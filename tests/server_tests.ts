/**
 * @file server_tests.ts
 * @author Ben Garratt
 * AI: 5% - JSDocs
 */

import { APIRoutes, type MessageType, PORT } from "../shared/src/index";

const SERVER_URL = `http://localhost:${PORT}`;

/**
 * Tests whether the server responds successfully to a POST request.
 * indicates a successful request.
 * @returns {Promise<boolean>} True if the server responds successfully, otherwise false.
 */
export async function testServerResponse(): Promise<boolean> {
    console.log("Starting server test...");
    try {
        const testMessage: MessageType = {
            id: Date.now(),
            text: "Test message",
            sender: "user",
        };

        console.log("Testing URL:", `${SERVER_URL}${APIRoutes.SEND_MESSAGE}`);

        const response = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(testMessage),
        });

        if (!response.ok) {
            console.error("Server returned an error:", response.status);
            console.error("Response body:", await response.text());
            return false;
        }

        console.log("Server responded successfully! \n");
        return true;
    } catch (error) {
        console.error("Failed to connect to the server:", error);
        return false;
    }
}

/**
 * Tests whether the server rejects a message containing empty text.
 * Sends an empty message to the server and checks whether a client
 * indicates a successful request.
 * @returns {Promise<boolean>} True if the server rejects the message, otherwise false.
 */
export async function testEmptyMessageRejected(): Promise<boolean> {
    console.log("Starting empty message rejection test...");
    try {
        const testMessage: MessageType = {
            id: Date.now(),
            text: "",
            sender: "user",
        };

        const response = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(testMessage),
        });

        if (response.status >= 400 && response.status < 500) {
            console.log("Server correctly rejected the empty message:", response.status, "\n");
            return true;
        }

        console.error("Server did not reject the empty message. Status:", response.status);
        console.error("Response body:", await response.text(), "\n");
        return false;
    } catch (error) {
        console.error("Failed to connect to the server:", error);
        return false;
    }
}

/**
 * Tests whether requesting a nonexistent endpoint returns a 404 status.
 * Sends a request to an invalid server endpoint and checks whether the server correctly responds with a 404 status code.
 *
 * @returns {Promise<boolean>} True if the server returns 404, otherwise false.
 */
export async function testInvalidEndpoint(): Promise<boolean> {
    console.log("Starting invalid endpoint test...");
    try {
        const response = await fetch(`${SERVER_URL}/invalid-endpoint`);

        if (response.status === 404) {
            console.log("\nServer correctly returned 404 for a nonexistent endpoint.\n");
            return true;
        }

        console.error("Server returned an unexpected status:", response.status);
        console.error("Response body:", await response.text());
        return false;
    } catch (error) {
        console.error("Failed to connect to the server:", error);
        return false;
    }
}

/**
 * Tests whether the server safely handles malformed JSON and incorrectly structured requests.
 * Sends one malformed JSON request and one request missing the expected message text field, then checks whether both are rejected with a client error status.
 * @returns {Promise<boolean>} True if both requests are rejected, otherwise false.
 */
export async function testInvalidRequestBody(): Promise<boolean> {
    console.log("Starting invalid request body test...");
    try {
        const malformedJsonResponse = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: '{"text":',
        });

        const invalidStructureResponse = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id: Date.now(),
                sender: "user",
            }),
        });

        const malformedJsonRejected =
            malformedJsonResponse.status >= 400 && malformedJsonResponse.status < 500;

        const invalidStructureRejected =
            invalidStructureResponse.status >= 400 && invalidStructureResponse.status < 500;

        if (malformedJsonRejected && invalidStructureRejected) {
            console.log("Server safely rejected both invalid requests.\n");
            return true;
        }

        console.error("Malformed JSON status:", malformedJsonResponse.status);
        console.error("Incorrectly structured request status:", invalidStructureResponse.status, "\n");
        return false;
    } catch (error) {
        console.error("Failed to complete invalid request body test:", error);
        return false;
    }
}

/**
 * Tests whether the server response contains the expected JSON fields.
 * Sends a valid test message and checks that the server returns a non-empty JSON array containing messages with valid id, text and sender fields.
 * @returns {Promise<boolean>} True if the response format is correct, otherwise false.
 */
export async function testResponseFormat(): Promise<boolean> {
    console.log("Starting response format test...");
    try {
        const testMessage: MessageType = {
            id: Date.now(),
            text: "Test response format",
            sender: "user",
        };

        const response = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(testMessage),
        });

        if (!response.ok) {
            console.error("Server returned an error:", response.status);
            return false;
        }

        const responseBody: unknown = await response.json();

        if (!Array.isArray(responseBody) || responseBody.length === 0) {
            console.error("Response is not a non-empty JSON array.");
            return false;
        }

        const message = responseBody[0];

        if (
            typeof message !== "object" ||
            message === null ||
            !("id" in message) ||
            typeof message.id !== "number" ||
            !("text" in message) ||
            typeof message.text !== "string" ||
            !("sender" in message) ||
            !["user", "freddie", "freddie-typing"].includes(
                message.sender as string
            )
        ) {
            console.error("Response is missing the expected fields or contains invalid field values.");
            console.error("Response body:", responseBody, "\n");
            return false;
        }

        console.log("Response format is valid.");
        return true;
    } catch (error) {
        console.error("Invalid JSON response or failed to connect:", error);
        return false;
    }
}

/**
 * Tests whether the server rejects messages exceeding 500 characters.
 * Sends a message containing 501 characters and checks whether the server responds with a 400 status code.
 * @returns {Promise<boolean>} True if the oversized message is rejected, otherwise false.
 */
export async function testMessageCharacterLimit(): Promise<boolean> {
    console.log("Starting message character limit test...");
    try {
        const oversizedMessage: MessageType = {
            id: Date.now(),
            text: "A".repeat(501),
            sender: "user",
        };

        const response = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(oversizedMessage),
        });

        if (response.status === 400) {
            console.log("Server correctly rejected the message exceeding 500 characters.");
            return true;
        }

        console.error("Server returned an unexpected status:", response.status);
        console.error("Response body:", await response.text());
        return false;
    } catch (error) {
        console.error("Failed to send oversized message:", error);
        return false;
    }
}

/**
 * Tests whether the download button successfully downloads the chat history as a JSON file.
 * Uses Playwright to open the frontend, locate the download button,trigger a download and verify the resulting filename and JSON content.
 * Also checks that typing indicators are excluded from the downloaded history. 
 * @returns {Promise<boolean>} True if the download succeeds and the downloaded file contains valid chat history, otherwise false.
 */
export async function testDownloadButton(): Promise<boolean> {
    console.log("Starting download button test...");

    try {
        const { chromium } = await import("@playwright/test");
        const browser = await chromium.launch();

        try {
            const page = await browser.newPage({
                acceptDownloads: true,
            });

            const response = await page.goto("http://localhost:5173");

            if (!response || !response.ok()) {
                console.error("Failed to load the frontend.");
                return false;
            }

            const button = page.locator("#download-chat-button");

            if (await button.count() === 0) {
                console.error("Download button was not found on the page.");
                return false;
            }

            await button.waitFor({ state: "visible" });

            const downloadPromise = page.waitForEvent("download", {
                timeout: 5000,
            });

            await button.click();

            const download = await downloadPromise;

            if (download.suggestedFilename() !== "chat-history.json") {
                console.error("Download returned an unexpected filename.");
                return false;
            }

            const stream = await download.createReadStream();

            if (!stream) {
                console.error("Download did not produce a file. \n");
                return false;
            }

            let content = "";

            for await (const chunk of stream) {
                content += chunk.toString();
            }

            const chatHistory = JSON.parse(content);

            if (!Array.isArray(chatHistory)) {
                console.error("Downloaded JSON is not an array.");
                return false;
            }

            if (chatHistory.some((message: MessageType) =>
                message.sender === "freddie-typing"
            )) {
                console.error("Downloaded chat contains a typing indicator.");
                return false;
            }

            console.log("Download button test passed. \n");
            return true;
        } finally {
            await browser.close();
        }
    } catch (error) {
        console.error("Download button test failed:", error, "\n");
        return false;
    }
}

/**
 * Tests whether the upload button successfully uploads a chat history JSON file.
 * Uses Playwright to open the frontend, locate the upload button and file input, then supplies a test chat history JSON file.
 * @returns {Promise<boolean>} True if the upload test completes successfully, otherwise false.
 */
export async function testUploadButton(): Promise<boolean> {
    console.log("Starting upload button test...");

    try {
        const { chromium } = await import("@playwright/test");
        const browser = await chromium.launch();

        try {
            const page = await browser.newPage();

            const response = await page.goto("http://localhost:5173");

            if (!response || !response.ok()) {
                console.error("Failed to load the frontend.");
                return false;
            }

            const button = page.locator("#upload-chat-button");

            if (await button.count() === 0) {
                console.error("Upload button was not found on the page.");
                return false;
            }

            await button.waitFor({ state: "visible" });

            const fileInput = page.locator('input[type="file"]');

            if (await fileInput.count() === 0) {
                console.error("File input was not found on the page.");
                return false;
            }

            const testChatHistory = [
                {
                    id: 1,
                    text: "Test upload message",
                    sender: "user",
                },
            ];

            await fileInput.setInputFiles("tests/test-chat-history.json");

            // TODO: Verify that the uploaded messages appear in the chat.

            console.log("Upload button test passed. \n");
            return true;
        } finally {
            await browser.close();
        }
    } catch (error) {
        console.error("Upload button test failed:", error, "\n");
        return false;
    }
}

/**
 * Runs all server tests concurrently.
 * @returns {Promise<void>} Resolves when all tests have completed, logging the results to the console.
 */
export async function runAllServerTests(): Promise<void> {
    console.log("Starting all server tests...");

    const results = await Promise.all([
        testServerResponse(),
        testEmptyMessageRejected(),
        testInvalidEndpoint(),
        testInvalidRequestBody(),
        testResponseFormat(),
        testMessageCharacterLimit(),
        testDownloadButton(),
        testUploadButton(),
    ]);

    const passed = results.filter((result) => result).length;
    const failed = results.length - passed;

    console.log(`Server tests completed. Passed: ${passed}, Failed: ${failed}`);
}

runAllServerTests();
