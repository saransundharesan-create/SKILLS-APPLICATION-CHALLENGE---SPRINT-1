/**
 * index.js
 * Skills Application Challenge - Sprint 1 Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('taskForm');

    // 1. Listen for the form submission event
    taskForm.addEventListener('submit', (event) => {
        // Prevent the default browser form submission / page refresh
        event.preventDefault();

        // 2. Grab all the input elements from the DOM
        const taskName = document.getElementById('taskName');
        const taskDescription = document.getElementById('taskDescription');
        const taskAssignedTo = document.getElementById('taskAssignedTo');
        const taskDueDate = document.getElementById('taskDueDate');
        const taskStatus = document.getElementById('taskStatus');

        // Flag to track overall form validity status
        let isFormValid = true;

        // ==========================================================================
        // 3. Validation Logic Functions
        // ==========================================================================

        // Helper function to mark an input field as INVALID
        function markInvalid(inputElement, errorMessage) {
            inputElement.classList.add('is-invalid');
            inputElement.classList.remove('is-valid');
            
            // Dynamically locate or update the invalid-feedback message block
            const feedbackContainer = inputElement.nextElementSibling;
            if (feedbackContainer && feedbackContainer.classList.contains('invalid-feedback')) {
                feedbackContainer.textContent = errorMessage;
            }
            isFormValid = false;
        }

        // Helper function to mark an input field as VALID
        function markValid(inputElement) {
            inputElement.classList.add('is-valid');
            inputElement.classList.remove('is-invalid');
        }

        // --- VALIDATE: Task Name (Cannot be empty, min 5 characters) ---
        if (taskName.value.trim() === "") {
            markInvalid(taskName, "Task name cannot be empty.");
        } else if (taskName.value.trim().length < 5) {
            markInvalid(taskName, "Task name must be at least 5 characters long.");
        } else {
            markValid(taskName);
        }

        // --- VALIDATE: Description (Cannot be empty, min 15 characters for meaningful detail) ---
        if (taskDescription.value.trim() === "") {
            markInvalid(taskDescription, "Description cannot be empty.");
        } else if (taskDescription.value.trim().length < 15) {
            markInvalid(taskDescription, "Please provide a more descriptive summary (at least 15 characters).");
        } else {
            markValid(taskDescription);
        }

        // --- VALIDATE: Assigned To (Cannot be empty, min 3 characters) ---
        if (taskAssignedTo.value.trim() === "") {
            markInvalid(taskAssignedTo, "Please assign this task to a team member.");
        } else if (taskAssignedTo.value.trim().length < 3) {
            markInvalid(taskAssignedTo, "Assigned name must be at least 3 characters.");
        } else {
            markValid(taskAssignedTo);
        }

        // --- VALIDATE: Due Date (Must be selected and cannot be in the past) ---
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Clear time boundaries for an accurate date comparison
        const selectedDate = new Date(taskDueDate.value);

        if (!taskDueDate.value) {
            markInvalid(taskDueDate, "Please select a valid target deadline.");
        } else if (selectedDate < today) {
            markInvalid(taskDueDate, "The due date cannot be set in the past.");
        } else {
            markValid(taskDueDate);
        }

        // --- VALIDATE: Status (Must pick one of the options) ---
        if (taskStatus.value === "") {
            markInvalid(taskStatus, "Please select a current phase status.");
        } else {
            markValid(taskStatus);
        }

        // ==========================================================================
        // 4. Submission Evaluation
        // ==========================================================================
        if (isFormValid) {
            console.log("Success! Form data passes all validation policies.");
            
            // Gather values into a structured object for upcoming Sprint 2 TaskManager mechanics
            const newTask = {
                name: taskName.value.trim(),
                description: taskDescription.value.trim(),
                assignedTo: taskAssignedTo.value.trim(),
                dueDate: taskDueDate.value,
                status: taskStatus.value
            };
            
            console.log("Captured Task Object:", newTask);

            // Optional: Reset form fields and visual validation flags upon clean success
            taskForm.reset();
            taskName.classList.remove('is-valid');
            taskDescription.classList.remove('is-valid');
            taskAssignedTo.classList.remove('is-valid');
            taskDueDate.classList.remove('is-valid');
            taskStatus.classList.remove('is-valid');
            
            alert("Task successfully validated and prepared!");
        } else {
            console.warn("Form validation failed. Errors are highlighted in the UI display.");
        }
    });
});