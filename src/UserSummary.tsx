import { useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";

type User = { id: number; name: string; username: string };
type Post = { userId: number; id: number };
type Todo = { userId: number; id: number; completed: boolean };

const UserSummary = () => {
  const queryClient = useQueryClient();

  const users = queryClient.getQueryData<User[]>(["users"]);
  const posts = queryClient.getQueryData<Post[]>(["posts"]);
  const todosFromCache = queryClient.getQueryData<Todo[]>(["todos"]); 

  const summary = useMemo(() => {
    if (!users || !posts) return null;

    const postsCount: Record<number, number> = {};
    posts.forEach(p => {
      postsCount[p.userId] = (postsCount[p.userId] || 0) + 1;
    });

    const todosByUser: Record<number, Todo[]> = {};

    users.forEach(user => {
      const ls = localStorage.getItem(`todos_${user.id}`);
      if (ls) {
        todosByUser[user.id] = JSON.parse(ls);
      } else if (todosFromCache) {
        todosByUser[user.id] = todosFromCache.filter(t => t.userId === user.id);
      }
    });

    const completedCount: Record<number, number> = {};
    Object.entries(todosByUser).forEach(([id, tds]) => {
      completedCount[+id] = tds.filter(t => t.completed).length;
    });

    const mostPosts = users.reduce((a, b) =>
      (postsCount[a.id] || 0) > (postsCount[b.id] || 0) ? a : b
    );

    const fewestPosts = users.reduce((a, b) =>
      (postsCount[a.id] || 0) < (postsCount[b.id] || 0) ? a : b
    );

    const mostCompletedTodos = users.reduce((a, b) =>
      (completedCount[a.id] || 0) > (completedCount[b.id] || 0) ? a : b
    );

    const fewestCompletedTodos = users.reduce((a, b) =>
      (completedCount[a.id] || 0) < (completedCount[b.id] || 0) ? a : b
    );

    return {
      totalUsers: users.length,
      mostPostsUser: { user: mostPosts, count: postsCount[mostPosts.id] || 0 },
      fewestPostsUser: { user: fewestPosts, count: postsCount[fewestPosts.id] || 0 },
      mostCompletedTodosUser: { user: mostCompletedTodos, count: completedCount[mostCompletedTodos.id] || 0 },
      fewestCompletedTodosUser: { user: fewestCompletedTodos, count: completedCount[fewestCompletedTodos.id] || 0 },
    };

  }, [users, posts, todosFromCache]);

  if (!summary) return <p className="text-center mt-8">Loading summary data...</p>;

  return (
    <div className="w-2/3 mx-auto my-10 grid grid-cols-2 gap-6">
      
      <div className="p-6 bg-white border rounded-lg shadow text-center">
        <h2 className="text-pink-500 font-semibold">Total Users</h2>
        <p className="text-xl mt-2">{summary.totalUsers}</p>
      </div>

      <div className="p-6 bg-white border rounded-lg shadow text-center">
        <h2 className="text-pink-500 font-semibold">Most Posts</h2>
        <p className="mt-2">{summary.mostPostsUser.user.name} — {summary.mostPostsUser.count}</p>
      </div>

      <div className="p-6 bg-white border rounded-lg shadow text-center">
        <h2 className="text-pink-500 font-semibold">Fewest Posts</h2>
        <p className="mt-2">{summary.fewestPostsUser.user.name} — {summary.fewestPostsUser.count}</p>
      </div>

      <div className="p-6 bg-white border rounded-lg shadow text-center">
        <h2 className="text-pink-500 font-semibold">Most Completed Todos</h2>
        <p className="mt-2">{summary.mostCompletedTodosUser.user.name} — {summary.mostCompletedTodosUser.count}</p>
      </div>

      <div className="p-6 bg-white border rounded-lg shadow text-center">
        <h2 className="text-pink-500 font-semibold">Fewest Completed Todos</h2>
        <p className="mt-2">{summary.fewestCompletedTodosUser.user.name} — {summary.fewestCompletedTodosUser.count}</p>
      </div>

    </div>
  );
};

export default UserSummary;
