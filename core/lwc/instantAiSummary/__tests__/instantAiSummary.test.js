import { createElement } from 'lwc';
import InstantAiSummary from 'c/instantAiSummary';

jest.mock(
    '@salesforce/apex/AiSummaryGenerateFromPrompt.generate',
    () => ({ default: jest.fn().mockResolvedValue('<p>Summary of the record.</p>') }),
    { virtual: true }
);

const flushPromises = () => new Promise(process.nextTick);

describe('c-instant-ai-summary', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('is accessible in loading state', async () => {
        const element = createElement('c-instant-ai-summary', {
            is: InstantAiSummary
        });
        document.body.appendChild(element);
        await Promise.resolve();
        await expect(element).toBeAccessible();
    });

    it('is accessible after loading an answer', async () => {
        const element = createElement('c-instant-ai-summary', {
            is: InstantAiSummary
        });
        element.recordId = '001000000000001AAA';
        element.promptTemplate = 'TestTemplate';
        document.body.appendChild(element);
        await flushPromises();
        await expect(element).toBeAccessible();
    });
});
