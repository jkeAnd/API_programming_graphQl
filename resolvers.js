
import { getAllTodos, getTodoById, addTodo, deleteTodo, updateTodo } from './databases/todosdb.js'

import { login } from './services/authServices.js'

export const resolvers = {
    Query: {
        getAllTodos: (parent, args, context) => {
            if(!context.user) {
                throw new Error('Not authenticated')
            }
            return getAllTodos()
        },
        getTodoById: (_, args) => getTodoById(args.id)
    },
    Mutation: {
        login: (_, { username, password }) => login(username, password),
        addTodo: (_, args) => addTodo(args),
        deleteTodo: (_, args) => deleteTodo(args.id),
        updateTodo: (_, args) => updateTodo(
            args.id,
            args.title,
            args.description,
            args.state,
            args.dueDate
        )
    }
}