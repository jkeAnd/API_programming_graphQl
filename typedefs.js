export const typeDefs = `

    """
    Authentication payload returned after a successufl login.
    containd jwt token related metadata 
    """
    type LoginResponse { 
        "the username for login"
        username: String!
        "The access token generated for the authenticated user"
        access_token: String!
        "The type of authentication token( typically 'Bearer')"
        token_type: String!
        "Time remaining until the access token expires"
        expires_in: String!
    }
    # General comment for coders use hash mark
    #Data type ...
    """
    Represents a Todo record in the system  
    """

    type Todo {
    "Unique identifier to the Todo item"
        id: ID!
        "Todo item title"
        title: String!
        "Description attached to todo object task"
        description: String!
        "State of todo task-> default todo"
        state: String!
        "Task due date"
        dueDate: String!
        "Date and time record was created at"
        createdAt: String!
        "Date and time record was modified at"
        updatedAt: String!
    }
    """
    Root query type defining the available read operations 
    """
    type Query {
        """
        Retrieve all Todo records from the database
        
        """
        getAllTodos: [Todo!]!
        """
        Retrieve a specific Todo item by the ID

        Arguments:
            - 'ID': the unique identifier of the user 

        """

        getTodoById(id : ID!): Todo!
    }

    """
    Root mutation type defining operations that modify data.
    """

    type Mutation {
        """ Authenticate a user and return an access token 

        Arguments:
            - username: the username of the user
            - password: the user's password 

            return a LoginResponse containning the authentication token and related metadata 

        """

        login(username: String!, password: String!): LoginResponse!

        """
        Add a new Todo to the database

        arguments: 
            - title: the title of the Todo item task
            - description
            - dueDate 

            Returns the newly created Todo object. 

        """

        addTodo(title: String!
                description: String!
                dueDate: String!): Todo!

        """
        
        Retrieve a specific Todo item by the ID and then deletes the todo returns true if successful false if id not found 

        Arguments:
            - 'ID': the unique identifier of the user 
        """
        deleteTodo(id: ID!): Boolean!

        """
        Update a specified todo item by the ID.  Returns updated todo item 
        """
        updateTodo(
        id:ID!
        title: String
        description: String
        state: String 
        dueDate: String 
         ): Todo 
    }

`