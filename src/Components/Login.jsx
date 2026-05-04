import { useForm } from "react-hook-form";


function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const response = await fetch("/api/users/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(data),
            });
            if (!response.ok){
                const errData = await response.text();
                console.error("Login failed", errData);
                return;
            }
            const result = await response.json();
            console.log("Logged in user:", result.User);
            localStorage.setItem("token", result.Token);
        } catch (err) {
            console.error("Error connecting to server:", err);
        }
    };


    return(
        <div className="text-sm rounded-md border border-slate-400 w-fit h-fit p-1 flex-col shadow-md bg-gray-700">
            <form className="flex flex-col gap-1 text-xs" onSubmit={handleSubmit(onSubmit)}>
                <input className="text-xs"
                    type="text"
                    {...register("UserName", { required: true })}
                    placeholder="Username"
                />

                <input
                    className="text-xs"
                    type="password"
                    {...register("Password", { required: true })}
                    placeholder="Password"
                />

                <input type="submit" value="Login" className="bg-green-800 rounded-sm cursor-pointer" />
            </form>
        </div>
    );
}

export default Login;