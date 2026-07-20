import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateEnrollmentData {
  enrollment_insert: Enrollment_Key;
}

export interface CreateMentorPostData {
  mentorPost_insert: MentorPost_Key;
}

export interface CreatePathData {
  path_insert: Path_Key;
}

export interface CreateResourceData {
  resource_insert: Resource_Key;
}

export interface CreateSkillData {
  skill_insert: Skill_Key;
}

export interface CreateStudentData {
  student_insert: Student_Key;
}

export interface DeleteEnrollmentData {
  enrollment_delete?: Enrollment_Key | null;
}

export interface DeleteMentorPostData {
  mentorPost_delete?: MentorPost_Key | null;
}

export interface DeletePathData {
  path_delete?: Path_Key | null;
}

export interface DeleteResourceData {
  resource_delete?: Resource_Key | null;
}

export interface DeleteSkillData {
  skill_delete?: Skill_Key | null;
}

export interface DeleteStudentData {
  student_delete?: Student_Key | null;
}

export interface Enrollment_Key {
  studentId: UUIDString;
  pathId: UUIDString;
  __typename?: 'Enrollment_Key';
}

export interface GetEnrollmentData {
  enrollment?: {
    status: string;
  };
}

export interface GetMentorPostData {
  mentorPost?: {
    content: string;
    author: {
      username: string;
    };
  };
}

export interface GetPathData {
  path?: {
    title: string;
    description: string;
  };
}

export interface GetResourceData {
  resource?: {
    title: string;
    url: string;
  };
}

export interface GetSkillData {
  skill?: {
    name: string;
    category: string;
  };
}

export interface GetStudentData {
  student?: {
    username: string;
    email: string;
    currentYear: number;
    bio?: string | null;
  };
}

export interface ListEnrollmentsData {
  enrollments: ({
    path: {
      title: string;
    };
    status: string;
  })[];
}

export interface ListMentorPostsData {
  mentorPosts: ({
    content: string;
    author: {
      username: string;
    };
  })[];
}

export interface ListPathsData {
  paths: ({
    title: string;
    difficultyLevel: string;
  })[];
}

export interface ListResourcesData {
  resources: ({
    title: string;
    type: string;
  })[];
}

export interface ListSkillsData {
  skills: ({
    name: string;
    category: string;
  })[];
}

export interface ListStudentsData {
  students: ({
    username: string;
    currentYear: number;
  })[];
}

export interface MentorPost_Key {
  id: UUIDString;
  __typename?: 'MentorPost_Key';
}

export interface Path_Key {
  id: UUIDString;
  __typename?: 'Path_Key';
}

export interface Resource_Key {
  id: UUIDString;
  __typename?: 'Resource_Key';
}

export interface Skill_Key {
  id: UUIDString;
  __typename?: 'Skill_Key';
}

export interface Student_Key {
  id: UUIDString;
  __typename?: 'Student_Key';
}

export interface UpdateEnrollmentData {
  enrollment_update?: Enrollment_Key | null;
}

export interface UpdateMentorPostData {
  mentorPost_update?: MentorPost_Key | null;
}

export interface UpdatePathData {
  path_update?: Path_Key | null;
}

export interface UpdateResourceData {
  resource_update?: Resource_Key | null;
}

export interface UpdateSkillData {
  skill_update?: Skill_Key | null;
}

export interface UpdateStudentData {
  student_update?: Student_Key | null;
}

interface CreateStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateStudentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateStudentData, undefined>;
  operationName: string;
}
export const createStudentRef: CreateStudentRef;

export function createStudent(): MutationPromise<CreateStudentData, undefined>;
export function createStudent(dc: DataConnect): MutationPromise<CreateStudentData, undefined>;

interface UpdateStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateStudentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateStudentData, undefined>;
  operationName: string;
}
export const updateStudentRef: UpdateStudentRef;

export function updateStudent(): MutationPromise<UpdateStudentData, undefined>;
export function updateStudent(dc: DataConnect): MutationPromise<UpdateStudentData, undefined>;

interface DeleteStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteStudentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteStudentData, undefined>;
  operationName: string;
}
export const deleteStudentRef: DeleteStudentRef;

export function deleteStudent(): MutationPromise<DeleteStudentData, undefined>;
export function deleteStudent(dc: DataConnect): MutationPromise<DeleteStudentData, undefined>;

interface GetStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetStudentData, undefined>;
  operationName: string;
}
export const getStudentRef: GetStudentRef;

export function getStudent(options?: ExecuteQueryOptions): QueryPromise<GetStudentData, undefined>;
export function getStudent(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetStudentData, undefined>;

interface ListStudentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListStudentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListStudentsData, undefined>;
  operationName: string;
}
export const listStudentsRef: ListStudentsRef;

export function listStudents(options?: ExecuteQueryOptions): QueryPromise<ListStudentsData, undefined>;
export function listStudents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListStudentsData, undefined>;

interface CreatePathRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreatePathData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreatePathData, undefined>;
  operationName: string;
}
export const createPathRef: CreatePathRef;

export function createPath(): MutationPromise<CreatePathData, undefined>;
export function createPath(dc: DataConnect): MutationPromise<CreatePathData, undefined>;

interface UpdatePathRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdatePathData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdatePathData, undefined>;
  operationName: string;
}
export const updatePathRef: UpdatePathRef;

export function updatePath(): MutationPromise<UpdatePathData, undefined>;
export function updatePath(dc: DataConnect): MutationPromise<UpdatePathData, undefined>;

interface DeletePathRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeletePathData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeletePathData, undefined>;
  operationName: string;
}
export const deletePathRef: DeletePathRef;

export function deletePath(): MutationPromise<DeletePathData, undefined>;
export function deletePath(dc: DataConnect): MutationPromise<DeletePathData, undefined>;

interface GetPathRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPathData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetPathData, undefined>;
  operationName: string;
}
export const getPathRef: GetPathRef;

export function getPath(options?: ExecuteQueryOptions): QueryPromise<GetPathData, undefined>;
export function getPath(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetPathData, undefined>;

interface ListPathsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPathsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListPathsData, undefined>;
  operationName: string;
}
export const listPathsRef: ListPathsRef;

export function listPaths(options?: ExecuteQueryOptions): QueryPromise<ListPathsData, undefined>;
export function listPaths(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListPathsData, undefined>;

interface CreateSkillRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateSkillData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateSkillData, undefined>;
  operationName: string;
}
export const createSkillRef: CreateSkillRef;

export function createSkill(): MutationPromise<CreateSkillData, undefined>;
export function createSkill(dc: DataConnect): MutationPromise<CreateSkillData, undefined>;

interface UpdateSkillRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateSkillData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateSkillData, undefined>;
  operationName: string;
}
export const updateSkillRef: UpdateSkillRef;

export function updateSkill(): MutationPromise<UpdateSkillData, undefined>;
export function updateSkill(dc: DataConnect): MutationPromise<UpdateSkillData, undefined>;

interface DeleteSkillRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteSkillData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteSkillData, undefined>;
  operationName: string;
}
export const deleteSkillRef: DeleteSkillRef;

export function deleteSkill(): MutationPromise<DeleteSkillData, undefined>;
export function deleteSkill(dc: DataConnect): MutationPromise<DeleteSkillData, undefined>;

interface GetSkillRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetSkillData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetSkillData, undefined>;
  operationName: string;
}
export const getSkillRef: GetSkillRef;

export function getSkill(options?: ExecuteQueryOptions): QueryPromise<GetSkillData, undefined>;
export function getSkill(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetSkillData, undefined>;

interface ListSkillsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSkillsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListSkillsData, undefined>;
  operationName: string;
}
export const listSkillsRef: ListSkillsRef;

export function listSkills(options?: ExecuteQueryOptions): QueryPromise<ListSkillsData, undefined>;
export function listSkills(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListSkillsData, undefined>;

interface CreateResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateResourceData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateResourceData, undefined>;
  operationName: string;
}
export const createResourceRef: CreateResourceRef;

export function createResource(): MutationPromise<CreateResourceData, undefined>;
export function createResource(dc: DataConnect): MutationPromise<CreateResourceData, undefined>;

interface UpdateResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateResourceData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateResourceData, undefined>;
  operationName: string;
}
export const updateResourceRef: UpdateResourceRef;

export function updateResource(): MutationPromise<UpdateResourceData, undefined>;
export function updateResource(dc: DataConnect): MutationPromise<UpdateResourceData, undefined>;

interface DeleteResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteResourceData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteResourceData, undefined>;
  operationName: string;
}
export const deleteResourceRef: DeleteResourceRef;

export function deleteResource(): MutationPromise<DeleteResourceData, undefined>;
export function deleteResource(dc: DataConnect): MutationPromise<DeleteResourceData, undefined>;

interface GetResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetResourceData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetResourceData, undefined>;
  operationName: string;
}
export const getResourceRef: GetResourceRef;

export function getResource(options?: ExecuteQueryOptions): QueryPromise<GetResourceData, undefined>;
export function getResource(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetResourceData, undefined>;

interface ListResourcesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListResourcesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListResourcesData, undefined>;
  operationName: string;
}
export const listResourcesRef: ListResourcesRef;

export function listResources(options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;
export function listResources(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;

interface CreateEnrollmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateEnrollmentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateEnrollmentData, undefined>;
  operationName: string;
}
export const createEnrollmentRef: CreateEnrollmentRef;

export function createEnrollment(): MutationPromise<CreateEnrollmentData, undefined>;
export function createEnrollment(dc: DataConnect): MutationPromise<CreateEnrollmentData, undefined>;

interface UpdateEnrollmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateEnrollmentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateEnrollmentData, undefined>;
  operationName: string;
}
export const updateEnrollmentRef: UpdateEnrollmentRef;

export function updateEnrollment(): MutationPromise<UpdateEnrollmentData, undefined>;
export function updateEnrollment(dc: DataConnect): MutationPromise<UpdateEnrollmentData, undefined>;

interface DeleteEnrollmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteEnrollmentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteEnrollmentData, undefined>;
  operationName: string;
}
export const deleteEnrollmentRef: DeleteEnrollmentRef;

export function deleteEnrollment(): MutationPromise<DeleteEnrollmentData, undefined>;
export function deleteEnrollment(dc: DataConnect): MutationPromise<DeleteEnrollmentData, undefined>;

interface GetEnrollmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetEnrollmentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetEnrollmentData, undefined>;
  operationName: string;
}
export const getEnrollmentRef: GetEnrollmentRef;

export function getEnrollment(options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentData, undefined>;
export function getEnrollment(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetEnrollmentData, undefined>;

interface ListEnrollmentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEnrollmentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListEnrollmentsData, undefined>;
  operationName: string;
}
export const listEnrollmentsRef: ListEnrollmentsRef;

export function listEnrollments(options?: ExecuteQueryOptions): QueryPromise<ListEnrollmentsData, undefined>;
export function listEnrollments(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListEnrollmentsData, undefined>;

interface CreateMentorPostRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateMentorPostData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateMentorPostData, undefined>;
  operationName: string;
}
export const createMentorPostRef: CreateMentorPostRef;

export function createMentorPost(): MutationPromise<CreateMentorPostData, undefined>;
export function createMentorPost(dc: DataConnect): MutationPromise<CreateMentorPostData, undefined>;

interface UpdateMentorPostRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateMentorPostData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateMentorPostData, undefined>;
  operationName: string;
}
export const updateMentorPostRef: UpdateMentorPostRef;

export function updateMentorPost(): MutationPromise<UpdateMentorPostData, undefined>;
export function updateMentorPost(dc: DataConnect): MutationPromise<UpdateMentorPostData, undefined>;

interface DeleteMentorPostRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteMentorPostData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteMentorPostData, undefined>;
  operationName: string;
}
export const deleteMentorPostRef: DeleteMentorPostRef;

export function deleteMentorPost(): MutationPromise<DeleteMentorPostData, undefined>;
export function deleteMentorPost(dc: DataConnect): MutationPromise<DeleteMentorPostData, undefined>;

interface GetMentorPostRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMentorPostData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMentorPostData, undefined>;
  operationName: string;
}
export const getMentorPostRef: GetMentorPostRef;

export function getMentorPost(options?: ExecuteQueryOptions): QueryPromise<GetMentorPostData, undefined>;
export function getMentorPost(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMentorPostData, undefined>;

interface ListMentorPostsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMentorPostsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMentorPostsData, undefined>;
  operationName: string;
}
export const listMentorPostsRef: ListMentorPostsRef;

export function listMentorPosts(options?: ExecuteQueryOptions): QueryPromise<ListMentorPostsData, undefined>;
export function listMentorPosts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMentorPostsData, undefined>;

