import { Button } from "antd";

export default function Login(){
    return (
        <div className="w-screen h-screen">
            <form className="shadow-xl w-80 rounded-md p-2">
                <p className="font-bold text-2xl text-center mb-2">Login account</p>
                <label className="font-semibold">Your email</label>
                <br />
                <input type="text" placeholder="name@company.com" className="border rounded bg-gray-100 pl-2 mb-4 min-w-full"/>
                <br />
                <label className="font-semibold">Password</label>
                <br />
                <input type="text" placeholder="" className="border rounded bg-gray-100 pl-2 min-w-full"/>
                <br />
                <Button type="primary" className="mt-4 min-w-full">Login</Button>
                <p className="mt-4 mb-3 text-center">Not already have an account? <span className="font-semibold">Register here</span></p>
            </form>
        </div>
    )
}