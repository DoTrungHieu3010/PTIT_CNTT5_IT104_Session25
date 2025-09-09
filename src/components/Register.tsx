import { Button } from "antd";

export default function Register(){
    return (
        <div className="w-screen h-screen">
            <form className="shadow-xl w-80 rounded-md p-2">
                <p className="font-bold text-2xl text-center mb-2">Create account</p>
                <label className="font-semibold">Your email</label>
                <br />
                <input type="text" placeholder="name@company.com" className="border rounded bg-gray-100 pl-2 mb-4 min-w-full"/>
                <br />
                <label className="font-semibold">Password</label>
                <br />
                <input type="text" placeholder="" className="border rounded bg-gray-100 mb-4 pl-2 min-w-full"/>
                <br />
                <label className="font-semibold">Confirm password</label>
                <br />
                <input type="text" placeholder="" className="border rounded bg-gray-100 pl-2 min-w-full"/>
                <br />
                <Button type="primary" className="mt-4 min-w-full">Login</Button>
                <p className="mt-4 mb-3 text-center">Already have an account? <span className="font-semibold">Login here</span></p>
            </form>
        </div>
    )
}