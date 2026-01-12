
import React, { useEffect, useState } from "react";
import { getUsers, createUser } from "../api/users";

function Form() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // Server-backed details (no localStorage)
    const [details, setDetails] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errMsg, setErrMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    // Load existing users from backend on mount
    useEffect(() => {
        setLoading(true);
        getUsers()
            .then(res => setDetails(res.data))
            .catch(err => {
                const msg = err.response?.data?.error || "Failed to load users";
                setErrMsg(msg);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrMsg("");
        setSuccessMsg("");

        const payload = {
            name: name.trim(),
            email: email.trim(),
        };

        // basic client-side validation
        if (!payload.name || !payload.email) {
            setErrMsg("Name and email are required.");
            return;
        }

        try {
            const res = await createUser(payload);
            // Append the newly created user from server response
            setDetails(prev => [...prev, res.data]);
            setName("");
            setEmail("");
            setSuccessMsg("User saved successfully.");
        } catch (err) {
            // Show validation or server error messages
            const msg =
                err.response?.data?.error ||                    // from GlobalExceptionHandler (e.g., "Email already exists")
                err.response?.data?.details?.[0]?.message ||    // field-level validation messages
                "Failed to save user";
            setErrMsg(msg);
        }
    };

    const handleReset = (e) => {
        e.preventDefault();
        setName("");
        setEmail("");
        setErrMsg("");
        setSuccessMsg("");
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="bg-white shadow-sm rounded-xl border border-gray-200">
                    <div className="px-6 py-5 border-b border-gray-200">
                        <h1 className="text-xl font-semibold text-gray-900">User Details</h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Please enter your name and email to continue.
                        </p>
                    </div>

                    <form className="px-6 py-5 space-y-5" onSubmit={handleSubmit}>
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="e.g., Alex Johnson"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                            />
                        </div>

                        {/* Messages */}
                        {errMsg && <p className="text-sm text-red-600">{errMsg}</p>}
                        {successMsg && <p className="text-sm text-green-600">{successMsg}</p>}

                        {/* Actions */}
                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                type="reset"
                                onClick={handleReset}
                                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
                            >
                                Reset
                            </button>
                            <button
                                type="submit"
                                className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>

                {/* List (server data) */}
                <div className="mt-6 bg-white shadow-sm rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-gray-900">Saved Users</h2>
                        {loading && <span className="text-xs text-gray-500">Loading…</span>}
                    </div>
                    {details.length === 0 ? (
                        <p className="mt-2 text-sm text-gray-600">No users yet.</p>
                    ) : (
                        <ul className="mt-2 space-y-1">
                            {details.map((u) => (
                                <li key={u.id} className="text-sm text-gray-800">
                                    {u.name} — <span className="text-gray-600">{u.email}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <p className="mt-4 text-center text-xs text-gray-500">
                    We value your privacy. Your details are kept confidential.
                </p>
            </div>
        </div>
    );
}

export default Form;
