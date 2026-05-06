import { useParams } from "react-router-dom";
import { AuthView } from "@daveyplate/better-auth-ui";

export default function AuthPage() {
    const {pathname} = useParams();

    return (
        <main className="p-6 flex flex-col justify-center items-center h-[80vh]">
            {/* @ts-ignore  */}
            <AuthView pathname={pathname} classNames={{
                form: {
                    // Use primaryButton or button here
                    primaryButton: "!bg-indigo-600 !text-white hover:!bg-indigo-500 w-full py-2 ...",
                    label: "text-zinc-300 font-medium mb-1.5",
                    input: "bg-zinc-900/50 border-zinc-800 text-white ...",
                },
                // Other AuthView specific classes (not in form)
                title: "text-2xl font-bold text-white",
                description: "text-zinc-400",
            }} />
        </main>
    )
}