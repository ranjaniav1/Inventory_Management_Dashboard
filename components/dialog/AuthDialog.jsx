"use client";

import { useState } from "react";
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { AlertCircle, CheckCircle } from "lucide-react";
import { Login, Register,  } from "@/services/user";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../ui/select";
import { CreateBusiness } from "@/services/business";

export default function AuthDialog({ onLoginSuccess }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(null);

    // login state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // register state
    const [registerData, setRegisterData] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
        role: "owner",
        firstname: "",
        lastname: "",
        gender: "male",
        businessName: "",
        businessType: "",
        address: "",
        country: "",
        zipcode: "",
    });

    // 🔑 login
    async function handleLogin(e) {
        e.preventDefault();
        try {
            setLoading(true);
            await Login({ email, password });
            setAlert({ type: "success", message: "Login successful!" });
            onLoginSuccess();
            setTimeout(() => setOpen(false), 1200);
        } catch (err) {
            setAlert({ type: "error", message: err.response?.data?.message || "Login failed" });
        } finally {
            setLoading(false);
        }
    }

    // 📝 register + business
    async function handleRegister(e) {
        e.preventDefault();
        try {
            setLoading(true);

            // 1. Register User
            const userRes = await Register({
                username: registerData.username,
                email: registerData.email,
                password: registerData.password,
                phone: registerData.phone,
                role: "owner",
                firstname: registerData.firstname,
                lastname: registerData.lastname,
                gender: registerData.gender,
            });

            // 2. Create Business
            await CreateBusiness({
                name: registerData.businessName,
                type: registerData.businessType,
                address: {
                    street: registerData.address,
                    country: registerData.country,
                    zipcode: registerData.zipcode,
                },
                contact: {
                    phone: registerData.phone,
                    email: registerData.email,
                },
            });

            setAlert({ type: "success", message: "Registration & business created successfully!" });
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
                <Button variant="default">Login</Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">Welcome</DialogTitle>
                </DialogHeader>

                <Tabs defaultValue="login" className="w-full mt-4">
                    <TabsList className="grid w-full grid-cols-2">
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

                            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? "Logging in..." : "Login"}
                            </Button>
                        </form>
                    </TabsContent>

                    {/* Register */}
                    <TabsContent value="register" className="space-y-4 mt-4 max-h-[70vh] overflow-y-auto p-2">
                        <form onSubmit={handleRegister} className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Username</Label>
                                <Input value={registerData.username} onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })} required />
                            </div>
                            <div>
                                <Label>Email</Label>
                                <Input type="email" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} required />
                            </div>
                            <div>
                                <Label>Password</Label>
                                <Input type="password" value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} required />
                            </div>
                            <div>
                                <Label>Phone</Label>
                                <Input value={registerData.phone} onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })} required />
                            </div>
                            <div>
                                <Label>Business Name</Label>
                                <Input value={registerData.businessName} onChange={(e) => setRegisterData({ ...registerData, businessName: e.target.value })} required />
                            </div>
                            <div>
                                <Label>Business Type</Label>
                                <Select value={registerData.businessType} onValueChange={(val) => setRegisterData({ ...registerData, businessType: val })}>
                                    <SelectTrigger className="w-full">
                                        <span>{registerData.businessType || "Select type"}</span>
                                    </SelectTrigger>
                                    <SelectContent className="w-full">
                                        <SelectItem value="retail">Retail</SelectItem>
                                        <SelectItem value="food_beverage">Food & Beverage</SelectItem>
                                        <SelectItem value="healthcare">Healthcare</SelectItem>
                                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                                        <SelectItem value="service">Service</SelectItem>
                                        <SelectItem value="wholesale">Wholesale</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label>Address</Label>
                                <Input value={registerData.address} onChange={(e) => setRegisterData({ ...registerData, address: e.target.value })} />
                            </div>
                            <div>
                                <Label>Country</Label>
                                <Input value={registerData.country} onChange={(e) => setRegisterData({ ...registerData, country: e.target.value })} />
                            </div>
                            <div>
                                <Label>Zipcode</Label>
                                <Input value={registerData.zipcode} onChange={(e) => setRegisterData({ ...registerData, zipcode: e.target.value })} />
                            </div>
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
