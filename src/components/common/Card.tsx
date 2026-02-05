import { type ReactNode, type ComponentPropsWithoutRef } from 'react';
import { motion } from 'framer-motion';

interface CardProps extends ComponentPropsWithoutRef<typeof motion.div> {
    children: ReactNode;
    hover?: boolean;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export function Card({
    children,
    className = '',
    hover = false,
    padding = 'md',
    ...props
}: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`
        ${hover ? 'card-hover' : 'card'}
        ${paddingClasses[padding]}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    );
}

interface CardHeaderProps {
    title: string;
    subtitle?: string;
    action?: ReactNode;
    icon?: ReactNode;
}

export function CardHeader({ title, subtitle, action, icon }: CardHeaderProps) {
    return (
        <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
                {icon && (
                    <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-500">
                        {icon}
                    </div>
                )}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
                    {subtitle && (
                        <p className="text-sm text-gray-500 dark:text-dark-muted">{subtitle}</p>
                    )}
                </div>
            </div>
            {action}
        </div>
    );
}
