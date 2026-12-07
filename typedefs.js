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
    Represents a user record in the system  
    """

    type User {
    "Unique identifier to the user"
        id: ID!
        "The user's name"
        name: String!
    }
    """
    Root query type defining the available read operations 
    """
    type Query {
        """
        Retrieve all user records from the database
        returns a list of users 
        """
        getAllUsers: [User!]!
        """
        Retrieve a specific use by ther ID

        Arguments:
            - 'ID': the unique identifier of the user 

        """

        getUserById(id : ID!): User!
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
        Add a new user to the database

        arguments: 
            - name: the name of the person

            Returns the newly created User object. 

        """

        addUser(name: String!): User!
    }

`