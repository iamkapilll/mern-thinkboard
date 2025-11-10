//5 frontend/src/lib/utils.js
export function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}