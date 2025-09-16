"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogIn } from "lucide-react";
import { Login, Register } from "@/services/user";
import CustomInput from "../common/CustomInpt";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useUser } from "@/app/context/UserContext";
import CustomButton from "../common/CustomButton";
import toast from "react-hot-toast";

export default function AuthDialog({ onLoginSuccess }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const { setUser } = useUser();
    // login state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // register state
    const [registerData, setRegisterData] = useState({
        user_name: "",
        business_name: "",
        email: "",
        password: "",
        role: "owner",
    });

    // 🔑 login
    async function handleLogin(e) {
        e.preventDefault();
        try {
            setLoading(true);
            const user = await Login({ email, password });

            if (!user.success) {
                toast.error(user.message || "❌ Login failed");
                return;
            }
            localStorage.setItem("token", user.data.token);
            localStorage.setItem("user", JSON.stringify(user.data));
            setUser(user.data);
            toast.success("Login Successful!");
            if (onLoginSuccess) onLoginSuccess();
            setTimeout(() => setOpen(false), 1200);
        } catch (err) {
            toast.error(err.message || "❌ Login failed");
        } finally {
            setLoading(false);
        }
    }


    // 📝 register
    async function handleRegister(e) {
        e.preventDefault();
        try {
            setLoading(true);

            await Register(registerData);

            const user = await Login({ email: registerData.email, password: registerData.password });
            localStorage.setItem("token", user.data.token);
            localStorage.setItem("user", JSON.stringify(user.data));
            setUser(user.data)
            toast.success("Registration Successfull!");
            if (onLoginSuccess) onLoginSuccess();
            setTimeout(() => setOpen(false), 1500);
        } catch (err) {
            toast.error(err.response?.data?.message || "❌ Registration failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <CustomButton label="Login" icon={<LogIn />} variant="destructive" />
            </DialogTrigger>

            <DialogContent className="bg-[var(--card)] text-[var(--card-foreground)] rounded-md shadow-lg">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">Welcome</DialogTitle>
                </DialogHeader>

                <Tabs defaultValue="login" className="w-full mt-4  ">
                    <TabsList className="grid w-full grid-cols-2 bg-[var(--sidebar)]">
                        <TabsTrigger value="login">Login</TabsTrigger>
                        <TabsTrigger value="register">Register</TabsTrigger>
                    </TabsList>

                    {/* Login */}
                    <TabsContent value="login">
                        <form onSubmit={handleLogin} className="space-y-4 mt-4">
                            <CustomInput
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <CustomInput
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <CustomButton type="submit" label="Submit " className="w-full" disabled={loading}>
                                {loading ? "Logging in..." : "Login"}
                            </CustomButton>
                        </form>
                    </TabsContent>

                    {/* Register */}
                    <TabsContent value="register" className="space-y-4 mt-4 max-h-[70vh] overflow-y-auto p-2">
                        <form onSubmit={handleRegister} className="grid grid-cols-2 gap-4">
                            <CustomInput
                                placeholder="Username"
                                value={registerData.user_name}
                                onChange={(e) => setRegisterData({ ...registerData, user_name: e.target.value })}
                                required
                            />
                            <CustomInput
                                placeholder="Business Name"
                                value={registerData.business_name}
                                onChange={(e) => setRegisterData({ ...registerData, business_name: e.target.value })}
                                required
                            />
                            <CustomInput
                                type="email"
                                placeholder="Email"
                                value={registerData.email}
                                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                                required
                            />
                            <CustomInput
                                type="password"
                                placeholder="Password"
                                value={registerData.password}
                                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                                required
                            />

                            {/* Role select menu */}
                            <Select
                                value={registerData.role}
                                onValueChange={(val) => setRegisterData({ ...registerData, role: val })}
                            >
                                <SelectTrigger className="w-full col-span-2">
                                    <SelectValue placeholder="Select role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="owner">Owner</SelectItem>
                                    <SelectItem value="superadmin">Superadmin</SelectItem>
                                </SelectContent>
                            </Select>

                            <div className="col-span-2">
                                <CustomButton type="submit" className="w-full mt-4"
                                    label={loading ? "Registering..." : "Register"} disabled={loading} />
                            </div>
                        </form>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
}
