import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { db, auth } from "@/App.jsx";
import { verifyBeforeUpdateEmail, reauthenticateWithCredential, onAuthStateChanged } from "firebase/auth";
import { useState, useEffect } from "react";
import { doc, writeBatch } from "firebase/firestore";

export function Settings() {
    const [email, setEmail] = useState("");
    const [uid, setUid] = useState("");
    const [updatedEmail, setUpdatedEmail] = useState(true);
    const [error, setError] = useState(null);

    async function handleEmailChange(newEmail) {
        await verifyBeforeUpdateEmail(auth.currentUser, newEmail)
            .then(() => {
                alert("Please verify your new email address to update your account settings.");
            })
            .catch((e) => {
                setError(e.message);
            });
    }

    onAuthStateChanged(auth, async (user) => {
        if(user) {
            await user.reload();

            const batch = writeBatch(db);
            batch.update(doc(db, `users/${user.uid}`), {
                email: user.email,
            }).commit().then(() => {
                setUpdatedEmail(true);
            });
        }
    });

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
                        <p>Email: {auth.currentUser.email}</p>
                        <p>UID: {uid}</p>
                    </CardDescription>
                </CardHeader>
            </Card>
            <Card className = "w-full max-w-xl p-5">
                <CardHeader>
                    <CardTitle>Change Settings</CardTitle>
                    <CardDescription>
                        <p>Change your account settings here.</p>
                    </CardDescription>
                </CardHeader>
                <div className =  "flex flex-row items-center justify-start gap-3 px-4">
                    <p>Email: </p>
                    <Input placeholder={auth.currentUser.email} onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div className = "flex flex-row items-center justify-start gap-3 px-4 py-2">
                    <Button onClick={() => handleEmailChange(email)}>Save Changes</Button>
                    {error && <p className = "text-red-500">{error}</p>}
                </div>
            </Card>
            {}
        </div>
    )
}