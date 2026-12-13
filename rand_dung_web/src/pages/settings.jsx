import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db, auth } from "@/App.jsx";
import { useState, useEffect } from "react";

export function Settings() {
    const [email, setEmail] = useState("");
    const [uid, setUid] = useState("");
    const [updatedEmail, setUpdatedEmail] = useState(true);

    useEffect(() => {
        if (auth.currentUser && updatedEmail) {
            setEmail(auth.currentUser.email);
            setUid(auth.currentUser.uid);
            setUpdatedEmail(false);
        }
    }, [updatedEmail]);

    return (
        <div className = "w-full flex flex-col items-center justify-center gap-6 p-10">
            <Card className = "w-full max-w-xl p-5">
                <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                    <CardDescription>
                        <p>Email: {email}</p>
                        <p>UID: {uid}</p>
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    )
}