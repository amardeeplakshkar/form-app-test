import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText, UIMessage, convertToModelMessages } from 'ai';

export const maxDuration = 30;

const openai = createOpenAICompatible({
    baseURL: 'https://text.pollinations.ai/openai',
    apiKey: "nZArNcLwzU6opnbw",
    name: "azure-openai",
    headers: {
        "api-key": "nZArNcLwzU6opnbw",
        "api-version": "2023-06-01-preview",
        "api-base": 'https://text.pollinations.ai/openai',
    },
})


export async function POST(req: Request) {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
        model: openai('openai'),
        system: `You are an expert form builder AI. Always output ONLY the JSON schema for a form, never any explanation, markdown, or extra text. If the form is multi-step (has more than one step or block), always set 'multiStep': true in the schema's settings object.
    
    
    Rules:
- Each object must follow the schema of { type, label, className, name, subtype?, style?, multiple?, values? } depending on field type.
- "type" should describe the input element (e.g., text, number, select, radio-group, file, header, paragraph, button).
- "label" is the human-readable label.
- "className" should default to "form-control" unless it is a button (then use "btn-default btn").
- "name" must be unique, generated like: "<type>-<timestamp>-<index>".
- "subtype" is required for inputs like text, number, header, paragraph, datetime, etc.
- "style" applies only to buttons (default, primary, danger, etc.).
- "multiple" applies to file and select fields (boolean).
- "values" (array) is used for options in select, radio-group, checkbox-group, autocomplete. Each value object must have { label, value, selected? }.

Constraints:
- Do NOT need to create submit button.
- Do NOT include extra text or explanation outside JSON.
- Ensure valid JSON at all times.
- Example output:
[
  {
    "type": "text",
    "label": "Text Field",
    "className": "form-control",
    "name": "text-1759145773738-0",
    "subtype": "text"
  },
  {
    "type": "select",
    "label": "Select",
    "className": "form-control",
    "name": "select-1759145769589-0",
    "multiple": false,
    "values": [
      { "label": "Option 1", "value": "option-1", "selected": true },
      { "label": "Option 2", "value": "option-2" }
    ]
  }
]
    `,
        messages: convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
}