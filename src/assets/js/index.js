export function exportExcel(data, title) {
    try {
        const link = document.createElement("a");
        let blob = new Blob([data.data], {
            type: "application/vnd.ms-excel",
        });
        link.style.display = "none";
        link.href = URL.createObjectURL(blob);
        link.download = title;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (e) {
        console.log(e)
    }

}




