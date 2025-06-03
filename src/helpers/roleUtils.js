export const showRestrictedPopup = (role) => {
    if (role !== 'admin') {
        alert("❌ Only Admins are allowed to perform this action.");
        return true;
    }
    return false;
};
