export class NotificationService {
    static show(message, options = {}) {
        const {
            type = 'info',
            duration = 3000,
            position = 'bottom-right'
        } = options;

        console.log(`[${type.toUpperCase()}] ${message}`);

        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Lumina Store', {
                body: message,
                icon: '/favicon.ico',
                tag: 'lumina-notification'
            });
        }
    }

    static async requestPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }
        return false;
    }
}