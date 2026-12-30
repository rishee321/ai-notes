import { useMemo } from "react";
import { useSession } from "@clerk/react";
import { createClerkSupabaseClient } from "../lib/supabase";

function useSupabase(){

    const {session} = useSession()

    const supabase = useMemo(()  => {

        if (!session) return null

        return createClerkSupabaseClient(session)
    } ,[session])

    return supabase


}

export default useSupabase