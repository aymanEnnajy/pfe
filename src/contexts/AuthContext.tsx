import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
    role: 'admin' | 'manager' | 'hr' | 'employee';
    organizationId: string;
    organizationName: string;
    departmentId?: string;
    departmentName?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    register: (data: RegisterData) => Promise<void>;
}

interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    organizationName?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for development
const mockUser: User = {
    id: '1',
    email: 'admin@jobintech.com',
    firstName: 'Ahmed',
    lastName: 'Benali',
    role: 'admin',
    organizationId: 'org-1',
    organizationName: 'Job In Tech',
    departmentId: 'dept-1',
    departmentName: 'Direction',
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const login = useCallback(async (email: string, _password: string) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // For demo, use mock user
            setUser({ ...mockUser, email });
            localStorage.setItem('token', 'mock-jwt-token');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('token');
    }, []);

    const register = useCallback(async (data: RegisterData) => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setUser({
                ...mockUser,
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName,
                organizationName: data.organizationName || 'My Organization',
            });
            localStorage.setItem('token', 'mock-jwt-token');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            logout,
            register
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
