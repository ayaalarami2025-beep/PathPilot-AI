# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetStudent*](#getstudent)
  - [*ListStudents*](#liststudents)
  - [*GetPath*](#getpath)
  - [*ListPaths*](#listpaths)
  - [*GetSkill*](#getskill)
  - [*ListSkills*](#listskills)
  - [*GetResource*](#getresource)
  - [*ListResources*](#listresources)
  - [*GetEnrollment*](#getenrollment)
  - [*ListEnrollments*](#listenrollments)
  - [*GetMentorPost*](#getmentorpost)
  - [*ListMentorPosts*](#listmentorposts)
- [**Mutations**](#mutations)
  - [*CreateStudent*](#createstudent)
  - [*UpdateStudent*](#updatestudent)
  - [*DeleteStudent*](#deletestudent)
  - [*CreatePath*](#createpath)
  - [*UpdatePath*](#updatepath)
  - [*DeletePath*](#deletepath)
  - [*CreateSkill*](#createskill)
  - [*UpdateSkill*](#updateskill)
  - [*DeleteSkill*](#deleteskill)
  - [*CreateResource*](#createresource)
  - [*UpdateResource*](#updateresource)
  - [*DeleteResource*](#deleteresource)
  - [*CreateEnrollment*](#createenrollment)
  - [*UpdateEnrollment*](#updateenrollment)
  - [*DeleteEnrollment*](#deleteenrollment)
  - [*CreateMentorPost*](#creatementorpost)
  - [*UpdateMentorPost*](#updatementorpost)
  - [*DeleteMentorPost*](#deletementorpost)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetStudent
You can execute the `GetStudent` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStudent(options?: ExecuteQueryOptions): QueryPromise<GetStudentData, undefined>;

interface GetStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentData, undefined>;
}
export const getStudentRef: GetStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudent(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetStudentData, undefined>;

interface GetStudentRef {
  ...
  (dc: DataConnect): QueryRef<GetStudentData, undefined>;
}
export const getStudentRef: GetStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentRef:
```typescript
const name = getStudentRef.operationName;
console.log(name);
```

### Variables
The `GetStudent` query has no variables.
### Return Type
Recall that executing the `GetStudent` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetStudentData {
  student?: {
    username: string;
    email: string;
    currentYear: number;
    bio?: string | null;
  };
}
```
### Using `GetStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudent } from '@dataconnect/generated';


// Call the `getStudent()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudent();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudent(dataConnect);

console.log(data.student);

// Or, you can use the `Promise` API.
getStudent().then((response) => {
  const data = response.data;
  console.log(data.student);
});
```

### Using `GetStudent`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentRef } from '@dataconnect/generated';


// Call the `getStudentRef()` function to get a reference to the query.
const ref = getStudentRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.student);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.student);
});
```

## ListStudents
You can execute the `ListStudents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listStudents(options?: ExecuteQueryOptions): QueryPromise<ListStudentsData, undefined>;

interface ListStudentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListStudentsData, undefined>;
}
export const listStudentsRef: ListStudentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listStudents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListStudentsData, undefined>;

interface ListStudentsRef {
  ...
  (dc: DataConnect): QueryRef<ListStudentsData, undefined>;
}
export const listStudentsRef: ListStudentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listStudentsRef:
```typescript
const name = listStudentsRef.operationName;
console.log(name);
```

### Variables
The `ListStudents` query has no variables.
### Return Type
Recall that executing the `ListStudents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListStudentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListStudentsData {
  students: ({
    username: string;
    currentYear: number;
  })[];
}
```
### Using `ListStudents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listStudents } from '@dataconnect/generated';


// Call the `listStudents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listStudents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listStudents(dataConnect);

console.log(data.students);

// Or, you can use the `Promise` API.
listStudents().then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

### Using `ListStudents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listStudentsRef } from '@dataconnect/generated';


// Call the `listStudentsRef()` function to get a reference to the query.
const ref = listStudentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listStudentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.students);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

## GetPath
You can execute the `GetPath` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPath(options?: ExecuteQueryOptions): QueryPromise<GetPathData, undefined>;

interface GetPathRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPathData, undefined>;
}
export const getPathRef: GetPathRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPath(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetPathData, undefined>;

interface GetPathRef {
  ...
  (dc: DataConnect): QueryRef<GetPathData, undefined>;
}
export const getPathRef: GetPathRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPathRef:
```typescript
const name = getPathRef.operationName;
console.log(name);
```

### Variables
The `GetPath` query has no variables.
### Return Type
Recall that executing the `GetPath` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPathData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPathData {
  path?: {
    title: string;
    description: string;
  };
}
```
### Using `GetPath`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPath } from '@dataconnect/generated';


// Call the `getPath()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPath();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPath(dataConnect);

console.log(data.path);

// Or, you can use the `Promise` API.
getPath().then((response) => {
  const data = response.data;
  console.log(data.path);
});
```

### Using `GetPath`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPathRef } from '@dataconnect/generated';


// Call the `getPathRef()` function to get a reference to the query.
const ref = getPathRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPathRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.path);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.path);
});
```

## ListPaths
You can execute the `ListPaths` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listPaths(options?: ExecuteQueryOptions): QueryPromise<ListPathsData, undefined>;

interface ListPathsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPathsData, undefined>;
}
export const listPathsRef: ListPathsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listPaths(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListPathsData, undefined>;

interface ListPathsRef {
  ...
  (dc: DataConnect): QueryRef<ListPathsData, undefined>;
}
export const listPathsRef: ListPathsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listPathsRef:
```typescript
const name = listPathsRef.operationName;
console.log(name);
```

### Variables
The `ListPaths` query has no variables.
### Return Type
Recall that executing the `ListPaths` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListPathsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListPathsData {
  paths: ({
    title: string;
    difficultyLevel: string;
  })[];
}
```
### Using `ListPaths`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listPaths } from '@dataconnect/generated';


// Call the `listPaths()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listPaths();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listPaths(dataConnect);

console.log(data.paths);

// Or, you can use the `Promise` API.
listPaths().then((response) => {
  const data = response.data;
  console.log(data.paths);
});
```

### Using `ListPaths`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listPathsRef } from '@dataconnect/generated';


// Call the `listPathsRef()` function to get a reference to the query.
const ref = listPathsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listPathsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.paths);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.paths);
});
```

## GetSkill
You can execute the `GetSkill` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSkill(options?: ExecuteQueryOptions): QueryPromise<GetSkillData, undefined>;

interface GetSkillRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetSkillData, undefined>;
}
export const getSkillRef: GetSkillRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSkill(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetSkillData, undefined>;

interface GetSkillRef {
  ...
  (dc: DataConnect): QueryRef<GetSkillData, undefined>;
}
export const getSkillRef: GetSkillRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSkillRef:
```typescript
const name = getSkillRef.operationName;
console.log(name);
```

### Variables
The `GetSkill` query has no variables.
### Return Type
Recall that executing the `GetSkill` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSkillData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSkillData {
  skill?: {
    name: string;
    category: string;
  };
}
```
### Using `GetSkill`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSkill } from '@dataconnect/generated';


// Call the `getSkill()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSkill();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSkill(dataConnect);

console.log(data.skill);

// Or, you can use the `Promise` API.
getSkill().then((response) => {
  const data = response.data;
  console.log(data.skill);
});
```

### Using `GetSkill`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSkillRef } from '@dataconnect/generated';


// Call the `getSkillRef()` function to get a reference to the query.
const ref = getSkillRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSkillRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.skill);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.skill);
});
```

## ListSkills
You can execute the `ListSkills` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listSkills(options?: ExecuteQueryOptions): QueryPromise<ListSkillsData, undefined>;

interface ListSkillsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSkillsData, undefined>;
}
export const listSkillsRef: ListSkillsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listSkills(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListSkillsData, undefined>;

interface ListSkillsRef {
  ...
  (dc: DataConnect): QueryRef<ListSkillsData, undefined>;
}
export const listSkillsRef: ListSkillsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listSkillsRef:
```typescript
const name = listSkillsRef.operationName;
console.log(name);
```

### Variables
The `ListSkills` query has no variables.
### Return Type
Recall that executing the `ListSkills` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListSkillsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListSkillsData {
  skills: ({
    name: string;
    category: string;
  })[];
}
```
### Using `ListSkills`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listSkills } from '@dataconnect/generated';


// Call the `listSkills()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listSkills();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listSkills(dataConnect);

console.log(data.skills);

// Or, you can use the `Promise` API.
listSkills().then((response) => {
  const data = response.data;
  console.log(data.skills);
});
```

### Using `ListSkills`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listSkillsRef } from '@dataconnect/generated';


// Call the `listSkillsRef()` function to get a reference to the query.
const ref = listSkillsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listSkillsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.skills);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.skills);
});
```

## GetResource
You can execute the `GetResource` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getResource(options?: ExecuteQueryOptions): QueryPromise<GetResourceData, undefined>;

interface GetResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetResourceData, undefined>;
}
export const getResourceRef: GetResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getResource(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetResourceData, undefined>;

interface GetResourceRef {
  ...
  (dc: DataConnect): QueryRef<GetResourceData, undefined>;
}
export const getResourceRef: GetResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getResourceRef:
```typescript
const name = getResourceRef.operationName;
console.log(name);
```

### Variables
The `GetResource` query has no variables.
### Return Type
Recall that executing the `GetResource` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetResourceData {
  resource?: {
    title: string;
    url: string;
  };
}
```
### Using `GetResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getResource } from '@dataconnect/generated';


// Call the `getResource()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getResource();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getResource(dataConnect);

console.log(data.resource);

// Or, you can use the `Promise` API.
getResource().then((response) => {
  const data = response.data;
  console.log(data.resource);
});
```

### Using `GetResource`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getResourceRef } from '@dataconnect/generated';


// Call the `getResourceRef()` function to get a reference to the query.
const ref = getResourceRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getResourceRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.resource);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.resource);
});
```

## ListResources
You can execute the `ListResources` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listResources(options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;

interface ListResourcesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListResourcesData, undefined>;
}
export const listResourcesRef: ListResourcesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listResources(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;

interface ListResourcesRef {
  ...
  (dc: DataConnect): QueryRef<ListResourcesData, undefined>;
}
export const listResourcesRef: ListResourcesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listResourcesRef:
```typescript
const name = listResourcesRef.operationName;
console.log(name);
```

### Variables
The `ListResources` query has no variables.
### Return Type
Recall that executing the `ListResources` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListResourcesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListResourcesData {
  resources: ({
    title: string;
    type: string;
  })[];
}
```
### Using `ListResources`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listResources } from '@dataconnect/generated';


// Call the `listResources()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listResources();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listResources(dataConnect);

console.log(data.resources);

// Or, you can use the `Promise` API.
listResources().then((response) => {
  const data = response.data;
  console.log(data.resources);
});
```

### Using `ListResources`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listResourcesRef } from '@dataconnect/generated';


// Call the `listResourcesRef()` function to get a reference to the query.
const ref = listResourcesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listResourcesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.resources);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.resources);
});
```

## GetEnrollment
You can execute the `GetEnrollment` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getEnrollment(options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentData, undefined>;

interface GetEnrollmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetEnrollmentData, undefined>;
}
export const getEnrollmentRef: GetEnrollmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getEnrollment(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentData, undefined>;

interface GetEnrollmentRef {
  ...
  (dc: DataConnect): QueryRef<GetEnrollmentData, undefined>;
}
export const getEnrollmentRef: GetEnrollmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getEnrollmentRef:
```typescript
const name = getEnrollmentRef.operationName;
console.log(name);
```

### Variables
The `GetEnrollment` query has no variables.
### Return Type
Recall that executing the `GetEnrollment` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetEnrollmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetEnrollmentData {
  enrollment?: {
    status: string;
  };
}
```
### Using `GetEnrollment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getEnrollment } from '@dataconnect/generated';


// Call the `getEnrollment()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getEnrollment();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getEnrollment(dataConnect);

console.log(data.enrollment);

// Or, you can use the `Promise` API.
getEnrollment().then((response) => {
  const data = response.data;
  console.log(data.enrollment);
});
```

### Using `GetEnrollment`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getEnrollmentRef } from '@dataconnect/generated';


// Call the `getEnrollmentRef()` function to get a reference to the query.
const ref = getEnrollmentRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getEnrollmentRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.enrollment);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollment);
});
```

## ListEnrollments
You can execute the `ListEnrollments` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listEnrollments(options?: ExecuteQueryOptions): QueryPromise<ListEnrollmentsData, undefined>;

interface ListEnrollmentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEnrollmentsData, undefined>;
}
export const listEnrollmentsRef: ListEnrollmentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listEnrollments(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListEnrollmentsData, undefined>;

interface ListEnrollmentsRef {
  ...
  (dc: DataConnect): QueryRef<ListEnrollmentsData, undefined>;
}
export const listEnrollmentsRef: ListEnrollmentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listEnrollmentsRef:
```typescript
const name = listEnrollmentsRef.operationName;
console.log(name);
```

### Variables
The `ListEnrollments` query has no variables.
### Return Type
Recall that executing the `ListEnrollments` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListEnrollmentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListEnrollmentsData {
  enrollments: ({
    path: {
      title: string;
    };
    status: string;
  })[];
}
```
### Using `ListEnrollments`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listEnrollments } from '@dataconnect/generated';


// Call the `listEnrollments()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listEnrollments();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listEnrollments(dataConnect);

console.log(data.enrollments);

// Or, you can use the `Promise` API.
listEnrollments().then((response) => {
  const data = response.data;
  console.log(data.enrollments);
});
```

### Using `ListEnrollments`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listEnrollmentsRef } from '@dataconnect/generated';


// Call the `listEnrollmentsRef()` function to get a reference to the query.
const ref = listEnrollmentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listEnrollmentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.enrollments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollments);
});
```

## GetMentorPost
You can execute the `GetMentorPost` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMentorPost(options?: ExecuteQueryOptions): QueryPromise<GetMentorPostData, undefined>;

interface GetMentorPostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMentorPostData, undefined>;
}
export const getMentorPostRef: GetMentorPostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMentorPost(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMentorPostData, undefined>;

interface GetMentorPostRef {
  ...
  (dc: DataConnect): QueryRef<GetMentorPostData, undefined>;
}
export const getMentorPostRef: GetMentorPostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMentorPostRef:
```typescript
const name = getMentorPostRef.operationName;
console.log(name);
```

### Variables
The `GetMentorPost` query has no variables.
### Return Type
Recall that executing the `GetMentorPost` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMentorPostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMentorPostData {
  mentorPost?: {
    content: string;
    author: {
      username: string;
    };
  };
}
```
### Using `GetMentorPost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMentorPost } from '@dataconnect/generated';


// Call the `getMentorPost()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMentorPost();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMentorPost(dataConnect);

console.log(data.mentorPost);

// Or, you can use the `Promise` API.
getMentorPost().then((response) => {
  const data = response.data;
  console.log(data.mentorPost);
});
```

### Using `GetMentorPost`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMentorPostRef } from '@dataconnect/generated';


// Call the `getMentorPostRef()` function to get a reference to the query.
const ref = getMentorPostRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMentorPostRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.mentorPost);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.mentorPost);
});
```

## ListMentorPosts
You can execute the `ListMentorPosts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMentorPosts(options?: ExecuteQueryOptions): QueryPromise<ListMentorPostsData, undefined>;

interface ListMentorPostsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMentorPostsData, undefined>;
}
export const listMentorPostsRef: ListMentorPostsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMentorPosts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMentorPostsData, undefined>;

interface ListMentorPostsRef {
  ...
  (dc: DataConnect): QueryRef<ListMentorPostsData, undefined>;
}
export const listMentorPostsRef: ListMentorPostsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMentorPostsRef:
```typescript
const name = listMentorPostsRef.operationName;
console.log(name);
```

### Variables
The `ListMentorPosts` query has no variables.
### Return Type
Recall that executing the `ListMentorPosts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMentorPostsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMentorPostsData {
  mentorPosts: ({
    content: string;
    author: {
      username: string;
    };
  })[];
}
```
### Using `ListMentorPosts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMentorPosts } from '@dataconnect/generated';


// Call the `listMentorPosts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMentorPosts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMentorPosts(dataConnect);

console.log(data.mentorPosts);

// Or, you can use the `Promise` API.
listMentorPosts().then((response) => {
  const data = response.data;
  console.log(data.mentorPosts);
});
```

### Using `ListMentorPosts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMentorPostsRef } from '@dataconnect/generated';


// Call the `listMentorPostsRef()` function to get a reference to the query.
const ref = listMentorPostsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMentorPostsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.mentorPosts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.mentorPosts);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateStudent
You can execute the `CreateStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createStudent(): MutationPromise<CreateStudentData, undefined>;

interface CreateStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateStudentData, undefined>;
}
export const createStudentRef: CreateStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createStudent(dc: DataConnect): MutationPromise<CreateStudentData, undefined>;

interface CreateStudentRef {
  ...
  (dc: DataConnect): MutationRef<CreateStudentData, undefined>;
}
export const createStudentRef: CreateStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createStudentRef:
```typescript
const name = createStudentRef.operationName;
console.log(name);
```

### Variables
The `CreateStudent` mutation has no variables.
### Return Type
Recall that executing the `CreateStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateStudentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateStudentData {
  student_insert: Student_Key;
}
```
### Using `CreateStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createStudent } from '@dataconnect/generated';


// Call the `createStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createStudent();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createStudent(dataConnect);

console.log(data.student_insert);

// Or, you can use the `Promise` API.
createStudent().then((response) => {
  const data = response.data;
  console.log(data.student_insert);
});
```

### Using `CreateStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createStudentRef } from '@dataconnect/generated';


// Call the `createStudentRef()` function to get a reference to the mutation.
const ref = createStudentRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createStudentRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_insert);
});
```

## UpdateStudent
You can execute the `UpdateStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateStudent(): MutationPromise<UpdateStudentData, undefined>;

interface UpdateStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateStudentData, undefined>;
}
export const updateStudentRef: UpdateStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateStudent(dc: DataConnect): MutationPromise<UpdateStudentData, undefined>;

interface UpdateStudentRef {
  ...
  (dc: DataConnect): MutationRef<UpdateStudentData, undefined>;
}
export const updateStudentRef: UpdateStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateStudentRef:
```typescript
const name = updateStudentRef.operationName;
console.log(name);
```

### Variables
The `UpdateStudent` mutation has no variables.
### Return Type
Recall that executing the `UpdateStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateStudentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateStudentData {
  student_update?: Student_Key | null;
}
```
### Using `UpdateStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateStudent } from '@dataconnect/generated';


// Call the `updateStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateStudent();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateStudent(dataConnect);

console.log(data.student_update);

// Or, you can use the `Promise` API.
updateStudent().then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

### Using `UpdateStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateStudentRef } from '@dataconnect/generated';


// Call the `updateStudentRef()` function to get a reference to the mutation.
const ref = updateStudentRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateStudentRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

## DeleteStudent
You can execute the `DeleteStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteStudent(): MutationPromise<DeleteStudentData, undefined>;

interface DeleteStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteStudentData, undefined>;
}
export const deleteStudentRef: DeleteStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteStudent(dc: DataConnect): MutationPromise<DeleteStudentData, undefined>;

interface DeleteStudentRef {
  ...
  (dc: DataConnect): MutationRef<DeleteStudentData, undefined>;
}
export const deleteStudentRef: DeleteStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteStudentRef:
```typescript
const name = deleteStudentRef.operationName;
console.log(name);
```

### Variables
The `DeleteStudent` mutation has no variables.
### Return Type
Recall that executing the `DeleteStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteStudentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteStudentData {
  student_delete?: Student_Key | null;
}
```
### Using `DeleteStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteStudent } from '@dataconnect/generated';


// Call the `deleteStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteStudent();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteStudent(dataConnect);

console.log(data.student_delete);

// Or, you can use the `Promise` API.
deleteStudent().then((response) => {
  const data = response.data;
  console.log(data.student_delete);
});
```

### Using `DeleteStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteStudentRef } from '@dataconnect/generated';


// Call the `deleteStudentRef()` function to get a reference to the mutation.
const ref = deleteStudentRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteStudentRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_delete);
});
```

## CreatePath
You can execute the `CreatePath` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createPath(): MutationPromise<CreatePathData, undefined>;

interface CreatePathRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreatePathData, undefined>;
}
export const createPathRef: CreatePathRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createPath(dc: DataConnect): MutationPromise<CreatePathData, undefined>;

interface CreatePathRef {
  ...
  (dc: DataConnect): MutationRef<CreatePathData, undefined>;
}
export const createPathRef: CreatePathRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createPathRef:
```typescript
const name = createPathRef.operationName;
console.log(name);
```

### Variables
The `CreatePath` mutation has no variables.
### Return Type
Recall that executing the `CreatePath` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePathData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreatePathData {
  path_insert: Path_Key;
}
```
### Using `CreatePath`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createPath } from '@dataconnect/generated';


// Call the `createPath()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPath();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPath(dataConnect);

console.log(data.path_insert);

// Or, you can use the `Promise` API.
createPath().then((response) => {
  const data = response.data;
  console.log(data.path_insert);
});
```

### Using `CreatePath`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPathRef } from '@dataconnect/generated';


// Call the `createPathRef()` function to get a reference to the mutation.
const ref = createPathRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPathRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.path_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.path_insert);
});
```

## UpdatePath
You can execute the `UpdatePath` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updatePath(): MutationPromise<UpdatePathData, undefined>;

interface UpdatePathRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdatePathData, undefined>;
}
export const updatePathRef: UpdatePathRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePath(dc: DataConnect): MutationPromise<UpdatePathData, undefined>;

interface UpdatePathRef {
  ...
  (dc: DataConnect): MutationRef<UpdatePathData, undefined>;
}
export const updatePathRef: UpdatePathRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePathRef:
```typescript
const name = updatePathRef.operationName;
console.log(name);
```

### Variables
The `UpdatePath` mutation has no variables.
### Return Type
Recall that executing the `UpdatePath` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePathData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePathData {
  path_update?: Path_Key | null;
}
```
### Using `UpdatePath`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePath } from '@dataconnect/generated';


// Call the `updatePath()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePath();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePath(dataConnect);

console.log(data.path_update);

// Or, you can use the `Promise` API.
updatePath().then((response) => {
  const data = response.data;
  console.log(data.path_update);
});
```

### Using `UpdatePath`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePathRef } from '@dataconnect/generated';


// Call the `updatePathRef()` function to get a reference to the mutation.
const ref = updatePathRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePathRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.path_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.path_update);
});
```

## DeletePath
You can execute the `DeletePath` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deletePath(): MutationPromise<DeletePathData, undefined>;

interface DeletePathRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeletePathData, undefined>;
}
export const deletePathRef: DeletePathRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deletePath(dc: DataConnect): MutationPromise<DeletePathData, undefined>;

interface DeletePathRef {
  ...
  (dc: DataConnect): MutationRef<DeletePathData, undefined>;
}
export const deletePathRef: DeletePathRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deletePathRef:
```typescript
const name = deletePathRef.operationName;
console.log(name);
```

### Variables
The `DeletePath` mutation has no variables.
### Return Type
Recall that executing the `DeletePath` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeletePathData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeletePathData {
  path_delete?: Path_Key | null;
}
```
### Using `DeletePath`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deletePath } from '@dataconnect/generated';


// Call the `deletePath()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deletePath();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deletePath(dataConnect);

console.log(data.path_delete);

// Or, you can use the `Promise` API.
deletePath().then((response) => {
  const data = response.data;
  console.log(data.path_delete);
});
```

### Using `DeletePath`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deletePathRef } from '@dataconnect/generated';


// Call the `deletePathRef()` function to get a reference to the mutation.
const ref = deletePathRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deletePathRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.path_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.path_delete);
});
```

## CreateSkill
You can execute the `CreateSkill` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createSkill(): MutationPromise<CreateSkillData, undefined>;

interface CreateSkillRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateSkillData, undefined>;
}
export const createSkillRef: CreateSkillRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSkill(dc: DataConnect): MutationPromise<CreateSkillData, undefined>;

interface CreateSkillRef {
  ...
  (dc: DataConnect): MutationRef<CreateSkillData, undefined>;
}
export const createSkillRef: CreateSkillRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSkillRef:
```typescript
const name = createSkillRef.operationName;
console.log(name);
```

### Variables
The `CreateSkill` mutation has no variables.
### Return Type
Recall that executing the `CreateSkill` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSkillData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSkillData {
  skill_insert: Skill_Key;
}
```
### Using `CreateSkill`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSkill } from '@dataconnect/generated';


// Call the `createSkill()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSkill();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSkill(dataConnect);

console.log(data.skill_insert);

// Or, you can use the `Promise` API.
createSkill().then((response) => {
  const data = response.data;
  console.log(data.skill_insert);
});
```

### Using `CreateSkill`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSkillRef } from '@dataconnect/generated';


// Call the `createSkillRef()` function to get a reference to the mutation.
const ref = createSkillRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSkillRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.skill_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.skill_insert);
});
```

## UpdateSkill
You can execute the `UpdateSkill` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateSkill(): MutationPromise<UpdateSkillData, undefined>;

interface UpdateSkillRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateSkillData, undefined>;
}
export const updateSkillRef: UpdateSkillRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSkill(dc: DataConnect): MutationPromise<UpdateSkillData, undefined>;

interface UpdateSkillRef {
  ...
  (dc: DataConnect): MutationRef<UpdateSkillData, undefined>;
}
export const updateSkillRef: UpdateSkillRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSkillRef:
```typescript
const name = updateSkillRef.operationName;
console.log(name);
```

### Variables
The `UpdateSkill` mutation has no variables.
### Return Type
Recall that executing the `UpdateSkill` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSkillData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSkillData {
  skill_update?: Skill_Key | null;
}
```
### Using `UpdateSkill`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSkill } from '@dataconnect/generated';


// Call the `updateSkill()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSkill();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSkill(dataConnect);

console.log(data.skill_update);

// Or, you can use the `Promise` API.
updateSkill().then((response) => {
  const data = response.data;
  console.log(data.skill_update);
});
```

### Using `UpdateSkill`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSkillRef } from '@dataconnect/generated';


// Call the `updateSkillRef()` function to get a reference to the mutation.
const ref = updateSkillRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSkillRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.skill_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.skill_update);
});
```

## DeleteSkill
You can execute the `DeleteSkill` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteSkill(): MutationPromise<DeleteSkillData, undefined>;

interface DeleteSkillRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteSkillData, undefined>;
}
export const deleteSkillRef: DeleteSkillRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteSkill(dc: DataConnect): MutationPromise<DeleteSkillData, undefined>;

interface DeleteSkillRef {
  ...
  (dc: DataConnect): MutationRef<DeleteSkillData, undefined>;
}
export const deleteSkillRef: DeleteSkillRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteSkillRef:
```typescript
const name = deleteSkillRef.operationName;
console.log(name);
```

### Variables
The `DeleteSkill` mutation has no variables.
### Return Type
Recall that executing the `DeleteSkill` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteSkillData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteSkillData {
  skill_delete?: Skill_Key | null;
}
```
### Using `DeleteSkill`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteSkill } from '@dataconnect/generated';


// Call the `deleteSkill()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteSkill();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteSkill(dataConnect);

console.log(data.skill_delete);

// Or, you can use the `Promise` API.
deleteSkill().then((response) => {
  const data = response.data;
  console.log(data.skill_delete);
});
```

### Using `DeleteSkill`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteSkillRef } from '@dataconnect/generated';


// Call the `deleteSkillRef()` function to get a reference to the mutation.
const ref = deleteSkillRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteSkillRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.skill_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.skill_delete);
});
```

## CreateResource
You can execute the `CreateResource` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createResource(): MutationPromise<CreateResourceData, undefined>;

interface CreateResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateResourceData, undefined>;
}
export const createResourceRef: CreateResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createResource(dc: DataConnect): MutationPromise<CreateResourceData, undefined>;

interface CreateResourceRef {
  ...
  (dc: DataConnect): MutationRef<CreateResourceData, undefined>;
}
export const createResourceRef: CreateResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createResourceRef:
```typescript
const name = createResourceRef.operationName;
console.log(name);
```

### Variables
The `CreateResource` mutation has no variables.
### Return Type
Recall that executing the `CreateResource` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateResourceData {
  resource_insert: Resource_Key;
}
```
### Using `CreateResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createResource } from '@dataconnect/generated';


// Call the `createResource()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createResource();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createResource(dataConnect);

console.log(data.resource_insert);

// Or, you can use the `Promise` API.
createResource().then((response) => {
  const data = response.data;
  console.log(data.resource_insert);
});
```

### Using `CreateResource`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createResourceRef } from '@dataconnect/generated';


// Call the `createResourceRef()` function to get a reference to the mutation.
const ref = createResourceRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createResourceRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.resource_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.resource_insert);
});
```

## UpdateResource
You can execute the `UpdateResource` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateResource(): MutationPromise<UpdateResourceData, undefined>;

interface UpdateResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateResourceData, undefined>;
}
export const updateResourceRef: UpdateResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateResource(dc: DataConnect): MutationPromise<UpdateResourceData, undefined>;

interface UpdateResourceRef {
  ...
  (dc: DataConnect): MutationRef<UpdateResourceData, undefined>;
}
export const updateResourceRef: UpdateResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateResourceRef:
```typescript
const name = updateResourceRef.operationName;
console.log(name);
```

### Variables
The `UpdateResource` mutation has no variables.
### Return Type
Recall that executing the `UpdateResource` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateResourceData {
  resource_update?: Resource_Key | null;
}
```
### Using `UpdateResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateResource } from '@dataconnect/generated';


// Call the `updateResource()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateResource();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateResource(dataConnect);

console.log(data.resource_update);

// Or, you can use the `Promise` API.
updateResource().then((response) => {
  const data = response.data;
  console.log(data.resource_update);
});
```

### Using `UpdateResource`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateResourceRef } from '@dataconnect/generated';


// Call the `updateResourceRef()` function to get a reference to the mutation.
const ref = updateResourceRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateResourceRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.resource_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.resource_update);
});
```

## DeleteResource
You can execute the `DeleteResource` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteResource(): MutationPromise<DeleteResourceData, undefined>;

interface DeleteResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteResourceData, undefined>;
}
export const deleteResourceRef: DeleteResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteResource(dc: DataConnect): MutationPromise<DeleteResourceData, undefined>;

interface DeleteResourceRef {
  ...
  (dc: DataConnect): MutationRef<DeleteResourceData, undefined>;
}
export const deleteResourceRef: DeleteResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteResourceRef:
```typescript
const name = deleteResourceRef.operationName;
console.log(name);
```

### Variables
The `DeleteResource` mutation has no variables.
### Return Type
Recall that executing the `DeleteResource` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteResourceData {
  resource_delete?: Resource_Key | null;
}
```
### Using `DeleteResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteResource } from '@dataconnect/generated';


// Call the `deleteResource()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteResource();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteResource(dataConnect);

console.log(data.resource_delete);

// Or, you can use the `Promise` API.
deleteResource().then((response) => {
  const data = response.data;
  console.log(data.resource_delete);
});
```

### Using `DeleteResource`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteResourceRef } from '@dataconnect/generated';


// Call the `deleteResourceRef()` function to get a reference to the mutation.
const ref = deleteResourceRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteResourceRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.resource_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.resource_delete);
});
```

## CreateEnrollment
You can execute the `CreateEnrollment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createEnrollment(): MutationPromise<CreateEnrollmentData, undefined>;

interface CreateEnrollmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateEnrollmentData, undefined>;
}
export const createEnrollmentRef: CreateEnrollmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createEnrollment(dc: DataConnect): MutationPromise<CreateEnrollmentData, undefined>;

interface CreateEnrollmentRef {
  ...
  (dc: DataConnect): MutationRef<CreateEnrollmentData, undefined>;
}
export const createEnrollmentRef: CreateEnrollmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createEnrollmentRef:
```typescript
const name = createEnrollmentRef.operationName;
console.log(name);
```

### Variables
The `CreateEnrollment` mutation has no variables.
### Return Type
Recall that executing the `CreateEnrollment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateEnrollmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateEnrollmentData {
  enrollment_insert: Enrollment_Key;
}
```
### Using `CreateEnrollment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createEnrollment } from '@dataconnect/generated';


// Call the `createEnrollment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createEnrollment();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createEnrollment(dataConnect);

console.log(data.enrollment_insert);

// Or, you can use the `Promise` API.
createEnrollment().then((response) => {
  const data = response.data;
  console.log(data.enrollment_insert);
});
```

### Using `CreateEnrollment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createEnrollmentRef } from '@dataconnect/generated';


// Call the `createEnrollmentRef()` function to get a reference to the mutation.
const ref = createEnrollmentRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createEnrollmentRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.enrollment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollment_insert);
});
```

## UpdateEnrollment
You can execute the `UpdateEnrollment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateEnrollment(): MutationPromise<UpdateEnrollmentData, undefined>;

interface UpdateEnrollmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateEnrollmentData, undefined>;
}
export const updateEnrollmentRef: UpdateEnrollmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateEnrollment(dc: DataConnect): MutationPromise<UpdateEnrollmentData, undefined>;

interface UpdateEnrollmentRef {
  ...
  (dc: DataConnect): MutationRef<UpdateEnrollmentData, undefined>;
}
export const updateEnrollmentRef: UpdateEnrollmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateEnrollmentRef:
```typescript
const name = updateEnrollmentRef.operationName;
console.log(name);
```

### Variables
The `UpdateEnrollment` mutation has no variables.
### Return Type
Recall that executing the `UpdateEnrollment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateEnrollmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateEnrollmentData {
  enrollment_update?: Enrollment_Key | null;
}
```
### Using `UpdateEnrollment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateEnrollment } from '@dataconnect/generated';


// Call the `updateEnrollment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateEnrollment();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateEnrollment(dataConnect);

console.log(data.enrollment_update);

// Or, you can use the `Promise` API.
updateEnrollment().then((response) => {
  const data = response.data;
  console.log(data.enrollment_update);
});
```

### Using `UpdateEnrollment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateEnrollmentRef } from '@dataconnect/generated';


// Call the `updateEnrollmentRef()` function to get a reference to the mutation.
const ref = updateEnrollmentRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateEnrollmentRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.enrollment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollment_update);
});
```

## DeleteEnrollment
You can execute the `DeleteEnrollment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteEnrollment(): MutationPromise<DeleteEnrollmentData, undefined>;

interface DeleteEnrollmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteEnrollmentData, undefined>;
}
export const deleteEnrollmentRef: DeleteEnrollmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteEnrollment(dc: DataConnect): MutationPromise<DeleteEnrollmentData, undefined>;

interface DeleteEnrollmentRef {
  ...
  (dc: DataConnect): MutationRef<DeleteEnrollmentData, undefined>;
}
export const deleteEnrollmentRef: DeleteEnrollmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteEnrollmentRef:
```typescript
const name = deleteEnrollmentRef.operationName;
console.log(name);
```

### Variables
The `DeleteEnrollment` mutation has no variables.
### Return Type
Recall that executing the `DeleteEnrollment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteEnrollmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteEnrollmentData {
  enrollment_delete?: Enrollment_Key | null;
}
```
### Using `DeleteEnrollment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteEnrollment } from '@dataconnect/generated';


// Call the `deleteEnrollment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteEnrollment();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteEnrollment(dataConnect);

console.log(data.enrollment_delete);

// Or, you can use the `Promise` API.
deleteEnrollment().then((response) => {
  const data = response.data;
  console.log(data.enrollment_delete);
});
```

### Using `DeleteEnrollment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteEnrollmentRef } from '@dataconnect/generated';


// Call the `deleteEnrollmentRef()` function to get a reference to the mutation.
const ref = deleteEnrollmentRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteEnrollmentRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.enrollment_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.enrollment_delete);
});
```

## CreateMentorPost
You can execute the `CreateMentorPost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createMentorPost(): MutationPromise<CreateMentorPostData, undefined>;

interface CreateMentorPostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateMentorPostData, undefined>;
}
export const createMentorPostRef: CreateMentorPostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMentorPost(dc: DataConnect): MutationPromise<CreateMentorPostData, undefined>;

interface CreateMentorPostRef {
  ...
  (dc: DataConnect): MutationRef<CreateMentorPostData, undefined>;
}
export const createMentorPostRef: CreateMentorPostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMentorPostRef:
```typescript
const name = createMentorPostRef.operationName;
console.log(name);
```

### Variables
The `CreateMentorPost` mutation has no variables.
### Return Type
Recall that executing the `CreateMentorPost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMentorPostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMentorPostData {
  mentorPost_insert: MentorPost_Key;
}
```
### Using `CreateMentorPost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMentorPost } from '@dataconnect/generated';


// Call the `createMentorPost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMentorPost();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMentorPost(dataConnect);

console.log(data.mentorPost_insert);

// Or, you can use the `Promise` API.
createMentorPost().then((response) => {
  const data = response.data;
  console.log(data.mentorPost_insert);
});
```

### Using `CreateMentorPost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMentorPostRef } from '@dataconnect/generated';


// Call the `createMentorPostRef()` function to get a reference to the mutation.
const ref = createMentorPostRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMentorPostRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.mentorPost_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.mentorPost_insert);
});
```

## UpdateMentorPost
You can execute the `UpdateMentorPost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateMentorPost(): MutationPromise<UpdateMentorPostData, undefined>;

interface UpdateMentorPostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateMentorPostData, undefined>;
}
export const updateMentorPostRef: UpdateMentorPostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMentorPost(dc: DataConnect): MutationPromise<UpdateMentorPostData, undefined>;

interface UpdateMentorPostRef {
  ...
  (dc: DataConnect): MutationRef<UpdateMentorPostData, undefined>;
}
export const updateMentorPostRef: UpdateMentorPostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMentorPostRef:
```typescript
const name = updateMentorPostRef.operationName;
console.log(name);
```

### Variables
The `UpdateMentorPost` mutation has no variables.
### Return Type
Recall that executing the `UpdateMentorPost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMentorPostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMentorPostData {
  mentorPost_update?: MentorPost_Key | null;
}
```
### Using `UpdateMentorPost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMentorPost } from '@dataconnect/generated';


// Call the `updateMentorPost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMentorPost();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMentorPost(dataConnect);

console.log(data.mentorPost_update);

// Or, you can use the `Promise` API.
updateMentorPost().then((response) => {
  const data = response.data;
  console.log(data.mentorPost_update);
});
```

### Using `UpdateMentorPost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMentorPostRef } from '@dataconnect/generated';


// Call the `updateMentorPostRef()` function to get a reference to the mutation.
const ref = updateMentorPostRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMentorPostRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.mentorPost_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.mentorPost_update);
});
```

## DeleteMentorPost
You can execute the `DeleteMentorPost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteMentorPost(): MutationPromise<DeleteMentorPostData, undefined>;

interface DeleteMentorPostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteMentorPostData, undefined>;
}
export const deleteMentorPostRef: DeleteMentorPostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMentorPost(dc: DataConnect): MutationPromise<DeleteMentorPostData, undefined>;

interface DeleteMentorPostRef {
  ...
  (dc: DataConnect): MutationRef<DeleteMentorPostData, undefined>;
}
export const deleteMentorPostRef: DeleteMentorPostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMentorPostRef:
```typescript
const name = deleteMentorPostRef.operationName;
console.log(name);
```

### Variables
The `DeleteMentorPost` mutation has no variables.
### Return Type
Recall that executing the `DeleteMentorPost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMentorPostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMentorPostData {
  mentorPost_delete?: MentorPost_Key | null;
}
```
### Using `DeleteMentorPost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMentorPost } from '@dataconnect/generated';


// Call the `deleteMentorPost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMentorPost();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMentorPost(dataConnect);

console.log(data.mentorPost_delete);

// Or, you can use the `Promise` API.
deleteMentorPost().then((response) => {
  const data = response.data;
  console.log(data.mentorPost_delete);
});
```

### Using `DeleteMentorPost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMentorPostRef } from '@dataconnect/generated';


// Call the `deleteMentorPostRef()` function to get a reference to the mutation.
const ref = deleteMentorPostRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMentorPostRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.mentorPost_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.mentorPost_delete);
});
```

