// Декоратор для додавання timestamp
export function withTimestamp(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args: any[]) {
        const timestamp = new Date().toISOString().replace('T', ' ').split('.')[0];
        const newArgs = args.map(arg => typeof arg === 'string' ? `[${timestamp}] ${arg}` : arg);
        return originalMethod.apply(this, newArgs);
    };
    return descriptor;
}

// Декоратор для перетворення в верхній регістр
export function uppercase(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args: any[]) {
        const newArgs = args.map(arg => typeof arg === 'string' ? arg.toUpperCase() : arg);
        return originalMethod.apply(this, newArgs);
    };
    return descriptor;
}
