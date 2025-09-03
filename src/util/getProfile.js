import callApi from "./api";

export default async function getProfile(profileId) {
    try {
        const response = await callApi(`/profile/fetch/id`, { profileID: profileId }, 'POST');
        if (response?.statusCode === 200) {
            return response?.data;
        }
    } catch (error) {
        console.error('Error making API request:', error);
        throw error;
    }
}