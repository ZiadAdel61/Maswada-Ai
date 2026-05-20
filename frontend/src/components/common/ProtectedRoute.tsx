import { Navigate } from 'react-router-dom';
import {useAuth} from '@clerk/react';
 import type { ReactNode } from 'react';
 import { Loader2 } from "lucide-react";



export function ProtectedRoute({children}: {children: ReactNode}) {
    const {isLoaded,isSignedIn}= useAuth()
    if(!isLoaded){
        return <div className="flex items-center justify-center h-screen">
            <Loader2 className="animate-spin" size={48} />
        </div>
    }
    if(!isSignedIn){
        return <Navigate to="/sign-in" replace />
    }
    return <>{children}</>
}

    
