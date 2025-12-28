import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"


const userList = [
    {name:"fahad", password:"123456"},
    {name:"sefat", password:"567890"},
    {name:"bellal", password:"098765"},
]





export const authOptions = {
  // Configure one or more authentication providers
  providers: [
   
     CredentialsProvider({
    // 'Sign in with {name} button
    name: 'Credentials',
    // form inputs
    credentials: {
      username: { label: "Username", type: "text", placeholder: "jsmith" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials, req) {
      const {username, password} = credentials
     
      const user = userList.find((u) => u.name == username)
      if(!user) return null

      const isPasswordOk = user.password == password

      if(isPasswordOk){
        return user
      }
        // my own login logic
      return null
    }
  })
    // ...add more providers here
  ],
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }