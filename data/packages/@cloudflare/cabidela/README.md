<div align="center">
  <a href="https://cabidela.pages.dev/">
    <img src="https://raw.githubusercontent.com/cloudflare/cabidela/refs/heads/main/assets/cabidela.png" width="500" height="auto" alt="cabidela"/>
  </a>
</div>

<p align="center">
    <em>Small, fast, eval-less, <a href="https://developers.cloudflare.com/workers/">Cloudflare Workers</a> compatible, dynamic JSON Schema validator.</em>
</p>

<hr />

## What is

Cabidela is a small, fast, eval-less, Cloudflare Workers compatible, dynamic JSON Schema validator. It implements a large subset of <https://json-schema.org/draft/2020-12/json-schema-validation> that should cover most use-cases. But not all. See limitations below.

Upgrading from 0.2.x? Validation changed in 0.3.0, see [Migrating to 0.3.0](#migrating-to-030).

## How to use

Install the package:

```bash
npm install @cloudflare/cabidela --save
```

Import it:

```ts
import { Cabidela } from "@cloudflare/cabidela";
```

Use it:

```ts
let schema: any = {
  type: "object",
  properties: {
    prompt: {
      type: "string",
      minLength: 1,
      maxLength: 131072,
      description: "The input text prompt for the model to generate a response.",
    },
    num_steps: {
      type: "number",
      minimum: 0,
      maximum: 20,
      description: "Increases the likelihood of the model introducing new topics.",
    },
  },
  required: ["prompt"],
};

const cabidela = new Cabidela(schema);

cabidela.validate({
  prompt: "Tell me a joke",
  num_steps: 5,
});
```

Cabidela implements a [Exception-Driven Validation](https://json-schema.org/implementers/interfaces#exception-driven-validation) approach. If any condition in the schema is not met, we throw an error.

## API

### New instance

`const cabidela = new Cabidela(schema: any, options?: CabidelaOptions)`

Cabidela takes a JSON-Schema and optional configuration flags:

- `applyDefaults`: boolean - If true, the validator will apply default values to the input object. Default is false.
- `errorMessages`: boolean - If true, the validator will use custom `errorMessage` messages from the schema. Default is false.
- `fullErrors`: boolean - If true, the validator will be more verbose when throwing errors for complex schemas (example: anyOf, oneOf's), set to false for shorter exceptions. Default is true.
- `useMerge`: boolean - Set to true if you want to use the `$merge` keyword. Default is false. See below for more information.
- `usePatch`: boolean - Set to true if you want to use the `$patch` keyword. Default is false. See below for more information.
- `subSchemas`: any[] - An optional array of sub-schemas that can be used with `$id` and `$ref`. See below for more information.

Returns a validation object.

You can change the schema at any time by calling `cabidela.setSchema(schema: any)`.

You can change the options at any time by calling `cabidela.setOptions(options: CabidelaOptions)`.

### Validate payload

Call `cabidela.validate(payload: any)` to validate your payload.

Returns truth if the payload is valid, throws an error otherwise.

```js
const payload = {
  messages: [
    { role: "system", content: "You're a helpful assistant" },
    { role: "user", content: "What is Cloudflare?" },
  ],
};

try {
  cabidela.validate(payload);
  console.log("Payload is valid");
} catch (e) {
  console.error(e);
}
```

## Modifying the payload

Some options, like `applyDefaults`, will modify the input object.

```js
const schema = {
  type: "object",
  properties: {
    prompt: {
      type: "string",
    },
    num_steps: {
      type: "number",
      default: 10,
    },
  },
};

const cabidela = new Cabidela(schema, { applyDefaults: true });

const payload = {
  prompt: "Tell me a joke",
});

cabidela.validate(payload);

console.log(payload);

// {
//   prompt: 'Tell me a joke',
//   num_steps: 10
// }

```

### oneOf defaults

Using `applyDefaults` with `oneOf` will one apply the default value of the sub-schema that matches the condition. For
example, using this schema:

```javascript
  {
    type: "object",
    oneOf: [
      {
        type: "object",
        properties: {
          sun: {
            type: "number",
            default: 9000,
          },
          moon: {
            type: "number",
            default: 9000,
          },
        },
        required: ["sun"],
      },
      {
        type: "object",
        properties: {
          sun: {
            type: "number",
            default: 9000,
          },
          moon: {
            type: "number",
            default: 9000,
          },
        },
        required: ["moon"],
      },
    ],
  };
```

- The payload `{ sun: 10}` will be modified to `{ sun: 10, moon: 9000 }`.
- The payload `{ moon: 10}` will be modified to `{ sun: 9000, moon: 10 }`.
- The payload `{ saturn: 10}` will throw an error because no condition is met.

### $id, $ref, $defs

The keywords [$id](https://json-schema.org/understanding-json-schema/structuring#id), [$ref](https://json-schema.org/understanding-json-schema/structuring#dollarref) and [$defs](https://json-schema.org/understanding-json-schema/structuring#defs) can be used to build and maintain complex schemas where the reusable parts are defined in separate schemas.

The following is the main schema and a `customer` sub-schema that defines the `contacts` and `address` properties.

```js
import { Cabidela } from "@cloudflare/cabidela";

const schema = {
  $id: "http://example.com/schemas/main",
  type: "object",
  properties: {
    name: { type: "string" },
    contacts: { $ref: "customer#/contacts" },
    address: { $ref: "customer#/address" },
    balance: { $ref: "$defs#/balance" },
  },
  required: ["name", "contacts", "address"],
  "$defs": {
    "balance": {
      type: "object",
      prope      properties: {
        currency: { type: "string" },
        amount: { type: "number" },
      },
    }
  }
};

const contactSchema = {
  $id: "http://example.com/schemas/customer",
  contacts: {
    type: "object",
    properties: {
      email: { type: "string" },
      phone: { type: "string" },
    },
    required: ["email", "phone"],
  },
  address: {
    type: "object",
    properties: {
      street: { type: "string" },
      city: { type: "string" },
      zip: { type: "string" },
      country: { type: "string" },
    },
    required: ["street", "city", "zip", "country"],
  },
};

const cabidela = new Cabidela(schema, { subSchemas: [contactSchema] });

cabidela.validate({
  name: "John",
  contacts: {
    email: "john@example.com",
    phone: "+123456789",
  },
  address: {
    street: "123 Main St",
    city: "San Francisco",
    zip: "94105",
    country: "USA",
  },
});
```

## Combined schemas and $merge

The standard way of combining and extending schemas is by using the [`allOf`](https://json-schema.org/understanding-json-schema/reference/combining#allOf) (AND), [`anyOf`](https://json-schema.org/understanding-json-schema/reference/combining#anyOf) (OR), [`oneOf`](https://json-schema.org/understanding-json-schema/reference/combining#oneOf) (XOR) and [`not`](https://json-schema.org/understanding-json-schema/reference/combining#not) keywords, all supported by this library.

Cabidela supports an additional keyword `$merge` (inspired by [Ajv](https://ajv.js.org/guide/combining-schemas.html#merge-and-patch-keywords)) that allows you to merge two objects. This is useful when you want to extend a schema with additional properties and `allOf`` is not enough.

Here's how it works:

```json
{
  "$merge": {
    "source": {
      "type": "object",
      "properties": { "p": { "type": "string" } },
      "additionalProperties": false
    },
    "with": {
      "properties": { "q": { "type": "number" } }
    }
  }
}
```

Resolves to:

```json
{
  "type": "object",
  "properties": {
    "p": {
      "type": "string" }
    },
    "q": {
      "type": "number"
    }
  },
  "additionalProperties": false
}
```

To use `$merge` set the `useMerge` flag to true when creating the instance.

```js
new Cabidela(schema, { useMerge: true });
```

You can combine `$merge` with `$id` and `$ref` keywords, which get resolved first, for even more flexibility.

## $patch

You can use `$patch` to remove properties from an object.

Here's how it works:

```json
{
  "$patch": {
    "source": {
      "type": "object",
      "properties": {
        "p": { "type": "string" },
        "q": { "type": "number" }
      },
      "additionalProperties": false
    },
    "with": {
      "properties": { "q": null }
    }
  }
}
```

Resolves to:

```json
{
  "type": "object",
  "properties": {
    "p": { "type": "string" }
  },
  "additionalProperties": false
}
```

To use `$patch` set the `usePatch` flag to true when creating the instance.

```js
new Cabidela(schema, { usePatch: true });
```

Like `$merge`, you can combine `$patch` with `$id` and `$ref` keywords, which get resolved first, for even more flexibility.

## Custom errors

If the new instance options has the `errorMessages` flag set to true, you can use the property `errorMessage` in the schema to define custom error messages.

```js
const schema = {
  type: "object",
  properties: {
    prompt: {
      type: "string",
    },
  },
  required: ["prompt"],
  errorMessage: "prompt required",
};

const cabidela = new Cabidela(schema, { errorMessages: true });

const payload = {
  missing: "prompt",
});

cabidela.validate(payload);
// throws "Error: prompt required"
```

## Tests

The tests can be found [here](./tests/).

Cabidela uses [vitest](https://vitest.dev/) to test internal methods and compliance with the [JSON Schema specification](https://json-schema.org/). To run the tests type:

```bash
npm run test
```

You can also run the tests with [Ajv](https://ajv.js.org/), or both. This allows us to compare the results and double-check how we interpret the specification.

```bash
npm run test-ajv
npm run test-all
```

## Performance

JSON Schema validators like Ajv tend to follow this pattern:

1. Instantiate a validator.
2. Compile the schema.
3. Validate one or more payloads against the (compiled) schema.

All of these steps have a cost. Compiling the schema makes sense if you are going to validate multiple payloads in the same session. But in the case of a Workers application we typically want to validate with the HTTP request, one payload at a time, and then we discard the validator.

Cabidela skips the compilation step and validates the payload directly against the schema.

In our benchmarks, Cabidela is significantly faster than Ajv on all operations if you don't reuse the validator. If you do reuse a compiled Ajv validator for many payloads, Ajv is faster: between about 3x and 20x in these benchmarks.

Here are some results, validating each payload with a new validator (Node.js 22):

```bash
  Cabidela - benchmarks/00-basic.bench.ts > allOf, two properties
    1240.92x faster than Ajv

  Cabidela - benchmarks/00-basic.bench.ts > allOf, two objects
    622.13x faster than Ajv

  Cabidela - benchmarks/00-basic.bench.ts > anyOf, two conditions
    1444.17x faster than Ajv

  Cabidela - benchmarks/00-basic.bench.ts > oneOf, two conditions
    695.77x faster than Ajv

  Cabidela - benchmarks/20-chat.bench.ts > Chat messages with oneOf content
    2.94x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > Big array payload
    383.63x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > Big object payload
    7.04x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > Deep schema, deep payload
    58.77x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > allOf, two properties
    1160.85x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > allOf, two objects
    735.63x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > anyOf, two conditions
    1400.19x faster than Ajv

  Cabidela - benchmarks/80-big-ops.bench.ts > oneOf, two conditions
    715.06x faster than Ajv
```

We use Vitest's [bench](https://vitest.dev/api/#bench) feature to run the benchmarks. You can find the benchmarks in the [benchmarks](./benchmarks/) folder and you can run them with:

```bash
npm run benchmark
```

## Migrating to 0.3.0

0.3.0 makes Cabidela follow the JSON Schema specification much more closely: every change was checked against Ajv. Most changes are stricter, so payloads that 0.2.x accepted can now fail. A few are looser, so some payloads that 0.2.x rejected now pass. The [CHANGELOG](./CHANGELOG.md) lists every change.

On 0.x versions, a `^0.2.x` range doesn't include 0.3.0, so you need to upgrade explicitly:

```bash
npm install @cloudflare/cabidela@^0.3.0
```

Then:

1. Run your tests with realistic payloads, especially for schemas that use `oneOf`, `anyOf`, `allOf`, `required`, `additionalProperties` or defaults. Look for payloads that are newly rejected **and** newly accepted.
2. Check your schemas for the patterns below.
3. If your code or tests match on error messages, check them again.

### Payloads that may now be rejected

- **Nested `oneOf`, `anyOf` and `allOf` are enforced.** In 0.2.x only a failure at the top of the schema was reported; below it, failures were ignored.

  ```js
  const schema = {
    type: "object",
    properties: { content: { oneOf: [{ type: "string" }, { type: "array" }] } },
  };
  new Cabidela(schema).validate({ content: true }); // 0.2.x: passes, 0.3.0: throws
  ```

- **`type: "object"` and `type: "array"` check the value's type**, including `null`. `{ o: null }` no longer passes `o: { type: "object" }`.
- **Keywords next to `oneOf`/`anyOf` are checked.** In 0.2.x, once a branch matched, the schema's own `properties`, `required`, `additionalProperties` and `unevaluatedProperties` were skipped. As the specification says, `additionalProperties: false` only allows the schema's own `properties`, not those declared in its branches. Use `unevaluatedProperties: false` for that:

  ```js
  const schema = {
    type: "object",
    properties: { model: { type: "string" } },
    oneOf: [
      { properties: { prompt: { type: "string" } }, required: ["prompt"] },
      { properties: { messages: { type: "array" } }, required: ["messages"] },
    ],
    unevaluatedProperties: false, // with additionalProperties: false, "prompt" would be rejected
  };
  new Cabidela(schema).validate({ model: "m", prompt: "p" }); // passes
  new Cabidela(schema).validate({ model: "m", prompt: "p", extra: 1 }); // throws (0.2.x: passed)
  ```

- **Every `allOf` entry is checked.** In 0.2.x entries were merged, so the `properties` and `required` of all but the last entry were dropped.
- **String and number keywords apply without a `type`.** `{ maxLength: 3 }` now rejects `"abcd"`.
- **`minProperties`/`maxProperties` on a nested object count that object's keys.** In 0.2.x they counted the keys of the top-level payload.
- **The `false` schema rejects any value**, for example `properties: { x: false }`.

### Payloads that may now be accepted

- **A `oneOf`/`anyOf` branch matches whenever it validates.** In 0.2.x a branch only counted if a property inside it matched. Under the specification, an object branch without `required` matches _any_ object, so it can now accept payloads meant for other branches. This is the most likely surprise. The fix is to add `required` to such branches:

  ```js
  const schema = {
    anyOf: [
      { type: "object", properties: { prompt: { type: "string" } }, required: ["prompt"] },
      { type: "object", properties: { requests: { type: "array" } } }, // add required: ["requests"]
    ],
  };
  new Cabidela(schema).validate({ prompt: 123 }); // 0.2.x: throws, 0.3.0: passes (the second branch matches)
  ```

- **`required` only checks that the key is present.** In 0.2.x the key also had to be matched by a schema, so `{ required: ["a"] }` rejected `{ a: 1 }`.
- **An absent optional object's own `required` isn't checked.** In 0.2.x, `{}` failed if an optional object property declared `required`.
- **`{ type: "array" }` without `items` allows any items.** In 0.2.x it failed with "No schema for path".

### Defaults

With `applyDefaults: true`:

- An absent `array` or `object` property gets its own `default`, which is then validated and filled in with its properties' defaults. 0.2.x ignored those defaults.
- Applied defaults are copies, so modifying a validated payload no longer modifies the schema's default.
- Defaults of an absent object's properties still create the object, but only when they cover all of the object's `required` keys.
- Inside `oneOf`/`anyOf` branches, defaults are still only applied from the matching branch, and never satisfy that branch's `required`.

### Other changes

- Cabidela now caches data derived from the schema. If you change a schema object in place after creating the instance, call `setSchema()` with it.
- The `oneOf` error message ends in `N matches found` instead of `N matches`. Because more of the schema is checked, the first error reported for an invalid payload can also differ.
- TypeScript: `throw()` returns `never`, and `SchemaNavigation.evaluatedProperties` is an `EvaluatedProperties` instead of a `Set<string>`.

## Current limitations

Cabidela supports most of JSON Schema specification, and should be useful for many applications, but it's not complete. **Currently** we do not support:

- Multiple (array of) types `{ "type": ["number", "string"] }`
- Pattern properties
- `dependentRequired`, `dependentSchemas`, `If-Then-Else`
- `minItems`, `maxItems`, `uniqueItems`, `contains`, `propertyNames` and `format`
- `items` for arrays that only contain numbers and strings: these arrays are accepted without checking their items

yet.
