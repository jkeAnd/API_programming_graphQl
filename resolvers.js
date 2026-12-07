import { getAllUsers, getUserById, addUser } from './databases/usersdb.js'
import { login } from './services/authServices.js'

export const resolvers = {
    Query: {
        getAllUsers: (parent, args, context) => {
            if(!context.user) {
                throw new Error('Not authenticated')
            }
            return getAllUsers()
        },
        getUserById: (_, args) => getUserById(args.id)
    },
    Mutation: {
        login: (_, { username, password }) => login(username, password),
        addUser: (_, args) => addUser(args)
    }
}