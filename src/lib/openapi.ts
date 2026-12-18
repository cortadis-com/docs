// Turns schemas/openapi.json (#178 P0) into what the REST reference page shows: endpoints
// grouped by tag, each with its parameters and its request and response shapes written as
// TypeScript-style types. Runs at build time only.

type Ref = { $ref: string };
export type Schema = {
	$ref?: string;
	type?: string | string[];
	enum?: (string | number | boolean | null)[];
	const?: string | number | boolean | null;
	format?: string;
	items?: Schema;
	properties?: Record<string, Schema>;
	required?: string[];
	additionalProperties?: boolean | Schema;
	oneOf?: Schema[];
	anyOf?: Schema[];
	allOf?: Schema[];
	nullable?: boolean;
	description?: string;
};
type MediaType = { schema?: Schema };
type Parameter = { name: string; in: string; required?: boolean; description?: string; schema?: Schema };
type Operation = {
	tags?: string[];
	summary?: string;
	description?: string;
	operationId?: string;
	parameters?: (Parameter | Ref)[];
	requestBody?: { required?: boolean; content?: Record<string, MediaType> } | Ref;
	responses?: Record<string, { description?: string; content?: Record<string, MediaType> } | Ref>;
};
export type OpenApi = {
	openapi: string;
	info?: { title?: string; version?: string; description?: string };
	paths?: Record<string, Record<string, Operation | Parameter[]>>;
	components?: { schemas?: Record<string, Schema>; parameters?: Record<string, Parameter> };
	tags?: { name: string; description?: string }[];
};

export type EndpointView = {
	id: string;
	method: string;
	path: string;
	summary: string;
	description: string;
	params: { name: string; in: string; required: boolean; type: string; description: string }[];
	request: string | null;
	responses: { status: string; description: string; type: string | null }[];
};
export type ReferenceView = {
	title: string;
	version: string;
	groups: { tag: string; description: string; endpoints: EndpointView[] }[];
	schemas: { name: string; description: string; type: string }[];
};

const METHODS = ['get', 'post', 'put', 'patch', 'delete'] as const;

function refName(ref: string): string {
	return ref.split('/').pop() ?? ref;
}

function isRef(value: object): value is Ref {
	return '$ref' in value && typeof (value as Ref).$ref === 'string';
}

function literal(value: string | number | boolean | null): string {
	return typeof value === 'string' ? `'${value}'` : String(value);
}

/** A schema as a TypeScript-style type. Named schemas stay names; `depth` indents objects. */
export function typeOf(schema: Schema | undefined, depth = 0): string {
	if (!schema) return 'unknown';
	if (schema.$ref) return refName(schema.$ref);
	if (schema.const !== undefined) return literal(schema.const);
	if (schema.enum) return schema.enum.map(literal).join(' | ');
	const union = schema.oneOf ?? schema.anyOf;
	if (union) return union.map((s) => typeOf(s, depth)).join(' | ');
	if (schema.allOf) return schema.allOf.map((s) => typeOf(s, depth)).join(' & ');
	const types = Array.isArray(schema.type) ? schema.type : schema.type ? [schema.type] : [];
	const named = types.map((t) => single(t, schema, depth));
	if (schema.nullable) named.push('null');
	if (named.length) return named.join(' | ');
	if (schema.properties) return single('object', schema, depth);
	return 'unknown';
}

function single(type: string, schema: Schema, depth: number): string {
	switch (type) {
		case 'integer':
		case 'number':
			return 'number';
		case 'string':
		case 'boolean':
		case 'null':
			return type;
		case 'array': {
			const inner = typeOf(schema.items, depth);
			return /[|&]/.test(inner) ? `(${inner})[]` : `${inner}[]`;
		}
		case 'object': {
			const props = Object.entries(schema.properties ?? {});
			const extra = schema.additionalProperties;
			if (!props.length) {
				if (extra && typeof extra === 'object') return `Record<string, ${typeOf(extra, depth)}>`;
				return 'Record<string, unknown>';
			}
			const pad = '  '.repeat(depth + 1);
			const required = new Set(schema.required ?? []);
			const lines = props.map(
				([name, prop]) => `${pad}${name}${required.has(name) ? '' : '?'}: ${typeOf(prop, depth + 1)};`
			);
			return `{\n${lines.join('\n')}\n${'  '.repeat(depth)}}`;
		}
		default:
			return 'unknown';
	}
}

function json(content: Record<string, MediaType> | undefined): Schema | undefined {
	if (!content) return undefined;
	return (content['application/json'] ?? Object.values(content)[0])?.schema;
}

export function buildReference(doc: OpenApi): ReferenceView {
	const sharedParams = doc.components?.parameters ?? {};
	const resolveParam = (p: Parameter | Ref): Parameter | undefined =>
		isRef(p) ? sharedParams[refName(p.$ref)] : p;
	const byTag = new Map<string, EndpointView[]>();

	for (const [path, item] of Object.entries(doc.paths ?? {})) {
		const common = Array.isArray(item.parameters) ? item.parameters : [];
		for (const method of METHODS) {
			const op = item[method];
			if (!op || Array.isArray(op)) continue;
			const params = [...common, ...(op.parameters ?? [])]
				.map(resolveParam)
				.filter((p): p is Parameter => !!p)
				.map((p) => ({
					name: p.name,
					in: p.in,
					required: !!p.required,
					type: typeOf(p.schema),
					description: p.description ?? ''
				}));
			const body = op.requestBody && !isRef(op.requestBody) ? json(op.requestBody.content) : undefined;
			const responses = Object.entries(op.responses ?? {}).map(([status, res]) => {
				if (isRef(res)) return { status, description: refName(res.$ref), type: null };
				const schema = json(res.content);
				return { status, description: res.description ?? '', type: schema ? typeOf(schema) : null };
			});
			const tag = op.tags?.[0] ?? (path.split('/').filter(Boolean)[1] || 'other');
			const endpoint: EndpointView = {
				id: op.operationId ?? `${method}-${path}`.replace(/[^a-zA-Z0-9]+/g, '-'),
				method: method.toUpperCase(),
				path,
				summary: op.summary ?? '',
				description: op.description ?? '',
				params,
				request: body ? typeOf(body) : null,
				responses
			};
			byTag.set(tag, [...(byTag.get(tag) ?? []), endpoint]);
		}
	}

	const tagInfo = new Map((doc.tags ?? []).map((t) => [t.name, t.description ?? '']));
	const order = [...(doc.tags ?? []).map((t) => t.name), ...[...byTag.keys()].sort()];
	const groups = [...new Set(order)]
		.filter((tag) => byTag.has(tag))
		.map((tag) => ({ tag, description: tagInfo.get(tag) ?? '', endpoints: byTag.get(tag) ?? [] }));

	const schemas = Object.entries(doc.components?.schemas ?? {})
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([name, schema]) => ({ name, description: schema.description ?? '', type: typeOf(schema) }));

	return {
		title: doc.info?.title ?? 'Cortadis API',
		version: doc.info?.version ?? '',
		groups,
		schemas
	};
}
