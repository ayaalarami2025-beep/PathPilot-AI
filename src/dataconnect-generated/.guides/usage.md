# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateStudent, useUpdateStudent, useDeleteStudent, useGetStudent, useListStudents, useCreatePath, useUpdatePath, useDeletePath, useGetPath, useListPaths } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateStudent();

const { data, isPending, isSuccess, isError, error } = useUpdateStudent();

const { data, isPending, isSuccess, isError, error } = useDeleteStudent();

const { data, isPending, isSuccess, isError, error } = useGetStudent();

const { data, isPending, isSuccess, isError, error } = useListStudents();

const { data, isPending, isSuccess, isError, error } = useCreatePath();

const { data, isPending, isSuccess, isError, error } = useUpdatePath();

const { data, isPending, isSuccess, isError, error } = useDeletePath();

const { data, isPending, isSuccess, isError, error } = useGetPath();

const { data, isPending, isSuccess, isError, error } = useListPaths();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createStudent, updateStudent, deleteStudent, getStudent, listStudents, createPath, updatePath, deletePath, getPath, listPaths } from '@dataconnect/generated';


// Operation CreateStudent: 
const { data } = await CreateStudent(dataConnect);

// Operation UpdateStudent: 
const { data } = await UpdateStudent(dataConnect);

// Operation DeleteStudent: 
const { data } = await DeleteStudent(dataConnect);

// Operation GetStudent: 
const { data } = await GetStudent(dataConnect);

// Operation ListStudents: 
const { data } = await ListStudents(dataConnect);

// Operation CreatePath: 
const { data } = await CreatePath(dataConnect);

// Operation UpdatePath: 
const { data } = await UpdatePath(dataConnect);

// Operation DeletePath: 
const { data } = await DeletePath(dataConnect);

// Operation GetPath: 
const { data } = await GetPath(dataConnect);

// Operation ListPaths: 
const { data } = await ListPaths(dataConnect);


```