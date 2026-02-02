export class DateFormatter {
    static formatter = new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: '2-digit',
    });

    static getDDMMMMYYYY(date: Date): string {
        return this.formatter.format(date);
    }

    static getFullDateWithTime(date: Date): string {
        const day = date.getDate();
        const month = date.toLocaleString('es-ES', { month: 'long' });
        const year = date.getFullYear();
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        return `${day} de ${month}, ${year} Hrs: ${hours}:${minutes}:${seconds}`;
    }

    static getDate(date: Date | string | null | undefined): string {
        if (!date) return '';

        const parsedDate = date instanceof Date ? date : new Date(date);

        if (isNaN(parsedDate.getTime())) return '';

        const day = parsedDate.getDate().toString().padStart(2, '0');
        const month = (parsedDate.getMonth() + 1).toString().padStart(2, '0');
        const year = parsedDate.getFullYear();

        return `${day} / ${month} / ${year}`;
    }


    static getDateCabecera(date: Date): string {
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('es-ES', { month: 'long' }).toUpperCase();
        const year = date.getFullYear();
        return `${month} / ${year}`;
    }
}