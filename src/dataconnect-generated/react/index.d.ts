import { CreateStudentData, UpdateStudentData, DeleteStudentData, GetStudentData, ListStudentsData, CreatePathData, UpdatePathData, DeletePathData, GetPathData, ListPathsData, CreateSkillData, UpdateSkillData, DeleteSkillData, GetSkillData, ListSkillsData, CreateResourceData, UpdateResourceData, DeleteResourceData, GetResourceData, ListResourcesData, CreateEnrollmentData, UpdateEnrollmentData, DeleteEnrollmentData, GetEnrollmentData, ListEnrollmentsData, CreateMentorPostData, UpdateMentorPostData, DeleteMentorPostData, GetMentorPostData, ListMentorPostsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateStudent(options?: useDataConnectMutationOptions<CreateStudentData, FirebaseError, void>): UseDataConnectMutationResult<CreateStudentData, undefined>;
export function useCreateStudent(dc: DataConnect, options?: useDataConnectMutationOptions<CreateStudentData, FirebaseError, void>): UseDataConnectMutationResult<CreateStudentData, undefined>;

export function useUpdateStudent(options?: useDataConnectMutationOptions<UpdateStudentData, FirebaseError, void>): UseDataConnectMutationResult<UpdateStudentData, undefined>;
export function useUpdateStudent(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateStudentData, FirebaseError, void>): UseDataConnectMutationResult<UpdateStudentData, undefined>;

export function useDeleteStudent(options?: useDataConnectMutationOptions<DeleteStudentData, FirebaseError, void>): UseDataConnectMutationResult<DeleteStudentData, undefined>;
export function useDeleteStudent(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteStudentData, FirebaseError, void>): UseDataConnectMutationResult<DeleteStudentData, undefined>;

export function useGetStudent(options?: useDataConnectQueryOptions<GetStudentData>): UseDataConnectQueryResult<GetStudentData, undefined>;
export function useGetStudent(dc: DataConnect, options?: useDataConnectQueryOptions<GetStudentData>): UseDataConnectQueryResult<GetStudentData, undefined>;

export function useListStudents(options?: useDataConnectQueryOptions<ListStudentsData>): UseDataConnectQueryResult<ListStudentsData, undefined>;
export function useListStudents(dc: DataConnect, options?: useDataConnectQueryOptions<ListStudentsData>): UseDataConnectQueryResult<ListStudentsData, undefined>;

export function useCreatePath(options?: useDataConnectMutationOptions<CreatePathData, FirebaseError, void>): UseDataConnectMutationResult<CreatePathData, undefined>;
export function useCreatePath(dc: DataConnect, options?: useDataConnectMutationOptions<CreatePathData, FirebaseError, void>): UseDataConnectMutationResult<CreatePathData, undefined>;

export function useUpdatePath(options?: useDataConnectMutationOptions<UpdatePathData, FirebaseError, void>): UseDataConnectMutationResult<UpdatePathData, undefined>;
export function useUpdatePath(dc: DataConnect, options?: useDataConnectMutationOptions<UpdatePathData, FirebaseError, void>): UseDataConnectMutationResult<UpdatePathData, undefined>;

export function useDeletePath(options?: useDataConnectMutationOptions<DeletePathData, FirebaseError, void>): UseDataConnectMutationResult<DeletePathData, undefined>;
export function useDeletePath(dc: DataConnect, options?: useDataConnectMutationOptions<DeletePathData, FirebaseError, void>): UseDataConnectMutationResult<DeletePathData, undefined>;

export function useGetPath(options?: useDataConnectQueryOptions<GetPathData>): UseDataConnectQueryResult<GetPathData, undefined>;
export function useGetPath(dc: DataConnect, options?: useDataConnectQueryOptions<GetPathData>): UseDataConnectQueryResult<GetPathData, undefined>;

export function useListPaths(options?: useDataConnectQueryOptions<ListPathsData>): UseDataConnectQueryResult<ListPathsData, undefined>;
export function useListPaths(dc: DataConnect, options?: useDataConnectQueryOptions<ListPathsData>): UseDataConnectQueryResult<ListPathsData, undefined>;

export function useCreateSkill(options?: useDataConnectMutationOptions<CreateSkillData, FirebaseError, void>): UseDataConnectMutationResult<CreateSkillData, undefined>;
export function useCreateSkill(dc: DataConnect, options?: useDataConnectMutationOptions<CreateSkillData, FirebaseError, void>): UseDataConnectMutationResult<CreateSkillData, undefined>;

export function useUpdateSkill(options?: useDataConnectMutationOptions<UpdateSkillData, FirebaseError, void>): UseDataConnectMutationResult<UpdateSkillData, undefined>;
export function useUpdateSkill(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateSkillData, FirebaseError, void>): UseDataConnectMutationResult<UpdateSkillData, undefined>;

export function useDeleteSkill(options?: useDataConnectMutationOptions<DeleteSkillData, FirebaseError, void>): UseDataConnectMutationResult<DeleteSkillData, undefined>;
export function useDeleteSkill(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteSkillData, FirebaseError, void>): UseDataConnectMutationResult<DeleteSkillData, undefined>;

export function useGetSkill(options?: useDataConnectQueryOptions<GetSkillData>): UseDataConnectQueryResult<GetSkillData, undefined>;
export function useGetSkill(dc: DataConnect, options?: useDataConnectQueryOptions<GetSkillData>): UseDataConnectQueryResult<GetSkillData, undefined>;

export function useListSkills(options?: useDataConnectQueryOptions<ListSkillsData>): UseDataConnectQueryResult<ListSkillsData, undefined>;
export function useListSkills(dc: DataConnect, options?: useDataConnectQueryOptions<ListSkillsData>): UseDataConnectQueryResult<ListSkillsData, undefined>;

export function useCreateResource(options?: useDataConnectMutationOptions<CreateResourceData, FirebaseError, void>): UseDataConnectMutationResult<CreateResourceData, undefined>;
export function useCreateResource(dc: DataConnect, options?: useDataConnectMutationOptions<CreateResourceData, FirebaseError, void>): UseDataConnectMutationResult<CreateResourceData, undefined>;

export function useUpdateResource(options?: useDataConnectMutationOptions<UpdateResourceData, FirebaseError, void>): UseDataConnectMutationResult<UpdateResourceData, undefined>;
export function useUpdateResource(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateResourceData, FirebaseError, void>): UseDataConnectMutationResult<UpdateResourceData, undefined>;

export function useDeleteResource(options?: useDataConnectMutationOptions<DeleteResourceData, FirebaseError, void>): UseDataConnectMutationResult<DeleteResourceData, undefined>;
export function useDeleteResource(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteResourceData, FirebaseError, void>): UseDataConnectMutationResult<DeleteResourceData, undefined>;

export function useGetResource(options?: useDataConnectQueryOptions<GetResourceData>): UseDataConnectQueryResult<GetResourceData, undefined>;
export function useGetResource(dc: DataConnect, options?: useDataConnectQueryOptions<GetResourceData>): UseDataConnectQueryResult<GetResourceData, undefined>;

export function useListResources(options?: useDataConnectQueryOptions<ListResourcesData>): UseDataConnectQueryResult<ListResourcesData, undefined>;
export function useListResources(dc: DataConnect, options?: useDataConnectQueryOptions<ListResourcesData>): UseDataConnectQueryResult<ListResourcesData, undefined>;

export function useCreateEnrollment(options?: useDataConnectMutationOptions<CreateEnrollmentData, FirebaseError, void>): UseDataConnectMutationResult<CreateEnrollmentData, undefined>;
export function useCreateEnrollment(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEnrollmentData, FirebaseError, void>): UseDataConnectMutationResult<CreateEnrollmentData, undefined>;

export function useUpdateEnrollment(options?: useDataConnectMutationOptions<UpdateEnrollmentData, FirebaseError, void>): UseDataConnectMutationResult<UpdateEnrollmentData, undefined>;
export function useUpdateEnrollment(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateEnrollmentData, FirebaseError, void>): UseDataConnectMutationResult<UpdateEnrollmentData, undefined>;

export function useDeleteEnrollment(options?: useDataConnectMutationOptions<DeleteEnrollmentData, FirebaseError, void>): UseDataConnectMutationResult<DeleteEnrollmentData, undefined>;
export function useDeleteEnrollment(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteEnrollmentData, FirebaseError, void>): UseDataConnectMutationResult<DeleteEnrollmentData, undefined>;

export function useGetEnrollment(options?: useDataConnectQueryOptions<GetEnrollmentData>): UseDataConnectQueryResult<GetEnrollmentData, undefined>;
export function useGetEnrollment(dc: DataConnect, options?: useDataConnectQueryOptions<GetEnrollmentData>): UseDataConnectQueryResult<GetEnrollmentData, undefined>;

export function useListEnrollments(options?: useDataConnectQueryOptions<ListEnrollmentsData>): UseDataConnectQueryResult<ListEnrollmentsData, undefined>;
export function useListEnrollments(dc: DataConnect, options?: useDataConnectQueryOptions<ListEnrollmentsData>): UseDataConnectQueryResult<ListEnrollmentsData, undefined>;

export function useCreateMentorPost(options?: useDataConnectMutationOptions<CreateMentorPostData, FirebaseError, void>): UseDataConnectMutationResult<CreateMentorPostData, undefined>;
export function useCreateMentorPost(dc: DataConnect, options?: useDataConnectMutationOptions<CreateMentorPostData, FirebaseError, void>): UseDataConnectMutationResult<CreateMentorPostData, undefined>;

export function useUpdateMentorPost(options?: useDataConnectMutationOptions<UpdateMentorPostData, FirebaseError, void>): UseDataConnectMutationResult<UpdateMentorPostData, undefined>;
export function useUpdateMentorPost(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateMentorPostData, FirebaseError, void>): UseDataConnectMutationResult<UpdateMentorPostData, undefined>;

export function useDeleteMentorPost(options?: useDataConnectMutationOptions<DeleteMentorPostData, FirebaseError, void>): UseDataConnectMutationResult<DeleteMentorPostData, undefined>;
export function useDeleteMentorPost(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteMentorPostData, FirebaseError, void>): UseDataConnectMutationResult<DeleteMentorPostData, undefined>;

export function useGetMentorPost(options?: useDataConnectQueryOptions<GetMentorPostData>): UseDataConnectQueryResult<GetMentorPostData, undefined>;
export function useGetMentorPost(dc: DataConnect, options?: useDataConnectQueryOptions<GetMentorPostData>): UseDataConnectQueryResult<GetMentorPostData, undefined>;

export function useListMentorPosts(options?: useDataConnectQueryOptions<ListMentorPostsData>): UseDataConnectQueryResult<ListMentorPostsData, undefined>;
export function useListMentorPosts(dc: DataConnect, options?: useDataConnectQueryOptions<ListMentorPostsData>): UseDataConnectQueryResult<ListMentorPostsData, undefined>;
