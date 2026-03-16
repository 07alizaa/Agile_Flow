import API from '../api/axios';

/**
 * Fetch all attachments (learning resources) for a given task.
 * @param {string|number} taskId
 * @returns {Promise<Array>} Array of resource objects
 */
export const getAttachments = async (taskId) => {
  const { data } = await API.get(`/tasks/${taskId}/resources`);
  return data.data; // Extracts the array from { success: true, count: N, data: [...] }
};

/**
 * Add a new attachment to a task.
 * @param {string|number} taskId
 * @param {{ title: string, url: string, resource_type: string }} resourceData
 * @returns {Promise<Object>} Newly created resource object
 */
export const addAttachment = async (taskId, resourceData) => {
  const { data } = await API.post(`/tasks/${taskId}/resources`, resourceData);
  return data.data;
};

/**
 * Delete an attachment by its own ID.
 * @param {string|number} id
 * @returns {Promise<void>}
 */
export const deleteAttachment = async (id) => {
  await API.delete(`/resources/${id}`);
};
