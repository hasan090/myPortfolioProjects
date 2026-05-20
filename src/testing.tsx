import { useEffect, useState } from "react";
// @ts-ignore
import { supabase } from "../supabaseClient";

export default function Testing() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);

        const { data, error } = await supabase
            .from("users")
            .select("*")
            .order("id", { ascending: true });

        if (error) {
            console.log("Error:", error.message);
        } else {
            setUsers(data);
        }

        setLoading(false);
    };

    const testConnection = async () => {
        const { data, error } = await supabase
            .from("users")
            .select("count(*)", { count: "exact", head: true });

        console.log("CONNECTION TEST:");
        console.log("data:", data);
        console.log("error:", error);
    };

    useEffect(() => {
        testConnection();
    }, []);
    return (
        <div
            style={{
                padding: "40px",
                fontFamily: "Arial",
            }}
        >
            <h1>Users List</h1>

            {loading ? (
                <p>Loading...</p>
            ) : users.length === 0 ? (
                <p>No users found</p>
            ) : (
                <div>
                    {users.map((user) => (
                        <div
                            key={user.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "15px",
                                marginBottom: "10px",
                                borderRadius: "10px",
                            }}
                        >
                            <h3>{user.name}</h3>

                            <p>Email: {user.email}</p>

                            <p>Age: {user.age}</p>

                            <p>
                                Created At:{" "}
                                {new Date(user.created_at).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}