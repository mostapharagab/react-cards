import { useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';

type User = { id: number; name: string; email: string; username: string };
type Post = { userId: number; title: string; body: string; id: number };
type Todo = { userId: number; title: string; completed: boolean; id: number };

const fetchUsers = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return (await res.json()) as User[];
};

const fetchPosts = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return (await res.json()) as Post[];
};

const fetchTodos = async (userId?: number) => {
  const localStorageKey = `todos_${userId}`;
  const storedTodos = localStorage.getItem(localStorageKey);

  if (storedTodos) return JSON.parse(storedTodos) as Todo[];

  const url = userId
    ? `https://jsonplaceholder.typicode.com/todos?userId=${userId}`
    : 'https://jsonplaceholder.typicode.com/todos';
  const res = await fetch(url);
  const data = (await res.json()) as Todo[];

  return data;
};

const UserDetails = () => {
  const { id } = useParams();
  const userId = Number(id);
  const queryClient = useQueryClient();
  const localStorageKey = `todos_${userId}`;

  const { data: user, status: userStatus } = useQuery<User[], Error, User | undefined>({
    queryKey: ['users'],
    queryFn: fetchUsers,
    select: (users) => users.find((u) => u.id === userId),
  });

  const { data: posts, status: postsStatus } = useQuery<Post[], Error, Post[] | undefined>({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    enabled: !!user,
    select: (postsData) => postsData.filter((post) => post.userId === user?.id),
  });

  const initialTodos = localStorage.getItem(localStorageKey);
  const parsedInitialTodos = initialTodos ? (JSON.parse(initialTodos) as Todo[]) : undefined;

  const { data: todos, status: todosStatus } = useQuery<Todo[], Error, Todo[] | undefined>({
    queryKey: ['todos', userId],
    queryFn: () => fetchTodos(userId),
    enabled: !!user,
    initialData: parsedInitialTodos,
    staleTime: Infinity,
  });

  if (userStatus === 'pending' || postsStatus === 'pending' || todosStatus === 'pending') {
    return <p className="text-center mt-10 text-xl">...Loading data</p>;
  }

  if (userStatus === 'error' || postsStatus === 'error' || todosStatus === 'error') {
    return <p className="text-center mt-10 text-xl text-red-600">Error loading data.</p>;
  }

  const handleTodoClick = (clickedTodo: Todo) => {
    const currentTodos = queryClient.getQueryData<Todo[]>(['todos', userId]);
    if (!currentTodos) return;

    const newTodos = currentTodos.map(todo =>
      todo.id === clickedTodo.id ? { ...todo, completed: !clickedTodo.completed } : todo
    );

    localStorage.setItem(localStorageKey, JSON.stringify(newTodos));
    queryClient.setQueryData<Todo[]>(['todos', userId], newTodos);
  };

  return (
    <>
      <div className="userCard flex flex-wrap overflow-auto flex-col gap-3 w-2/4 mx-auto bg-white rounded-lg my-[10px] p-8 text-slate-700 font-sans">
        <h1 className="text-pink-500 text-center font-bold text-lg">User Info</h1>
        <div>
          <span className="font-semibold">Name</span>: {user ? user.name : 'User not found'}
        </div>
        <div>
          <span className="font-semibold">Email</span>: {user ? user.email : 'Email not found'}
        </div>
      </div>

      <div className="userCard flex flex-col gap-3 w-2/4 mx-auto bg-white rounded-lg my-[10px] p-8 text-slate-700 font-sans">
        <h1 className="text-pink-500 text-center font-bold text-lg">User Posts</h1>
        <div className="post-card flex-wrap overflow-auto h-[500px]">
          {posts && posts.length > 0 ? (
            posts.map((post: Post) => (
              <div
                key={post.id}
                className="my-8 border border-gray-300 p-8 rounded-lg bg-gray-100"
              >
                <h1 className="font-semibold mb-4 text-lg">{post.title}</h1>
                <p className="overflow-auto">{post.body}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No posts found for this user.</p>
          )}
        </div>
      </div>

      <div className="userCard flex flex-col gap-3 w-2/4 mx-auto bg-white rounded-lg my-[10px] p-8 text-slate-700 font-sans">
        <h1 className="text-pink-500 text-center font-bold text-lg">User Todos</h1>
        <div className="todos-card flex-wrap overflow-auto h-[300px]">
          {todos && todos.length > 0 ? (
            todos.map((todo) => (
              <div key={todo.id} className="overflow-auto">
                <p
                  onClick={() => handleTodoClick(todo)}
                  className={`cursor-pointer border rounded-lg p-4 text-center my-4 transition-colors duration-200 ${
                    todo.completed
                      ? 'line-through bg-green-200/100 text-green-800'
                      : 'bg-red-200/100 text-red-800'
                  }`}
                >
                  {todo.title}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No todos found for this user.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default UserDetails;
