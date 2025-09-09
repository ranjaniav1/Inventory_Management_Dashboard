"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { AlertCircle, CheckCircle, LogIn } from "lucide-react";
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

export default function AuthDialog({ onLoginSuccess }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(null);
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
            setUser(user)

            setAlert({ type: "success", message: "Login successful!" });
            onLoginSuccess();
            setTimeout(() => setOpen(false), 1200);
        } catch (err) {
            setAlert({ type: "error", message: err.response?.data?.message || "Login failed" });
        } finally {
            setLoading(false);
        }
    }

    // 📝 register
    async function handleRegister(e) {
        e.preventDefault();
        try {
            setLoading(true);

            await Register({
                user_name: registerData.user_name,
                business_name: registerData.business_name,
                email: registerData.email,
                password: registerData.password,
                role: registerData.role,
            });

            const user = await Login({ email: registerData.email, password: registerData.password });
            setUser(user)
            onLoginSuccess();
            setAlert({ type: "success", message: "Welcome to  inventory system" });
            setTimeout(() => setOpen(false), 1500);
        } catch (err) {
            setAlert({ type: "error", message: err.response?.data?.message || "Registration failed" });
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <CustomButton label="Login" icon={<LogIn />} variant="destructive" />
            </DialogTrigger>

            <DialogContent className="max-w-lg bg-[var(--card)] text-[var(--card-foreground)] shadow-lg rounded-lg">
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
                            {alert && (
                                <Alert variant={alert.type === "success" ? "default" : "destructive"}>
                                    {alert.type === "success" ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                                    <AlertTitle>{alert.type === "success" ? "Success" : "Error"}</AlertTitle>
                                    <AlertDescription>{alert.message}</AlertDescription>
                                </Alert>
                            )}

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
                                <Button type="submit" className="w-full mt-4" disabled={loading}>
                                    {loading ? "Registering..." : "Register"}
                                </Button>
                            </div>
                        </form>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
}
