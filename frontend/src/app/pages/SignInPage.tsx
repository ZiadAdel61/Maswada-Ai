import { SignIn } from "@clerk/react"

function SignInPage() {
    return (
        <div className="flex items-center justify-center h-screen">
            <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" />
        </div>
    )
}

export default SignInPage