
export const createTxt = (data: any, fileName: string) => {
    // funcion que crea el texto 

    const blob = new Blob([JSON.stringify(data)], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}