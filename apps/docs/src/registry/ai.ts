import type { ComponentDoc } from './types'

const className = {
  name: 'className',
  type: 'string',
  description: 'Additional classes merged with the defaults using cn().',
}

export const ai: ComponentDoc[] = [
  {
    slug: 'chat',
    registryItems: ['conversation', 'message', 'prompt-input', 'reasoning', 'code-block', 'suggestion'],
    title: 'Chat',
    description: 'A complete chat interface composed from Conversation, Message, Reasoning, CodeBlock and PromptInput.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'chat-demo' }],
    usage: {
      import: `import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
  Message,
  MessageContent,
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from '@kerdosui/react'`,
      code: `<div className="flex h-[560px] flex-col">
  <Conversation className="flex-1">
    <ConversationContent>
      {messages.map((m) => (
        <Message key={m.id} from={m.role}>
          <MessageContent>{m.content}</MessageContent>
        </Message>
      ))}
    </ConversationContent>
    <ConversationScrollButton />
  </Conversation>

  <PromptInput onSubmit={send} onStop={stop} status={status}>
    <PromptInputTextarea />
    <PromptInputToolbar>
      <PromptInputSubmit />
    </PromptInputToolbar>
  </PromptInput>
</div>`,
    },
    accessibility: [
      'The message list is a role="log" live region, so new messages are announced politely.',
      'The demo uses canned replies. Replace pickReply with a call to your model API and stream tokens into the same state.',
    ],
  },
  {
    slug: 'message',
    title: 'Message',
    description: 'A chat message row with an avatar and a bubble, for user and assistant turns.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'message-demo' }],
    usage: {
      import: `import { Message, MessageAvatar, MessageContent, TypingIndicator } from '@kerdosui/react'`,
      code: `<Message from="user">
  <MessageContent>Hello!</MessageContent>
</Message>
<Message from="assistant">
  <MessageAvatar name="Kerdos" />
  <MessageContent>Hi, how can I help?</MessageContent>
</Message>`,
    },
    api: [
      { name: 'Message', props: [
        { name: 'from', type: '"user" | "assistant" | "system"', description: 'Who sent it. User messages align right with a filled bubble; assistant messages are plain; system messages are centered.' },
        className,
      ] },
      { name: 'MessageAvatar', props: [
        { name: 'src', type: 'string', description: 'Image URL.' },
        { name: 'name', type: 'string', default: '"AI"', description: 'Used for the fallback initials and alt text.' },
      ] },
      { name: 'TypingIndicator', props: [
        { name: 'label', type: 'string', default: '"Assistant is typing"', description: 'Accessible label.' },
      ] },
    ],
  },
  {
    slug: 'conversation',
    title: 'Conversation',
    description: 'A scrolling message list that stays pinned to the latest message and shows a jump button when you scroll up.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'conversation-demo' }],
    usage: {
      import: `import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from '@kerdosui/react'`,
      code: `<Conversation className="h-[420px]">
  <ConversationContent>
    {messages.length === 0 ? (
      <ConversationEmptyState title="No messages yet" />
    ) : (
      messages.map((m) => <Message key={m.id} from={m.role}>...</Message>)
    )}
  </ConversationContent>
  <ConversationScrollButton />
</Conversation>`,
    },
    api: [
      { name: 'Conversation', description: 'The scroll container. Give it a height.', props: [className] },
      { name: 'ConversationEmptyState', props: [
        { name: 'title', type: 'string', default: '"No messages yet"', description: 'Heading.' },
        { name: 'description', type: 'string', description: 'Supporting text. Pass children to replace both.' },
      ] },
    ],
    accessibility: ['Renders role="log" with aria-live="polite". The scroll button has the label "Scroll to latest message".'],
  },
  {
    slug: 'prompt-input',
    title: 'Prompt Input',
    description: 'A growing text box for chat prompts with submit on Enter, a stop button and a token counter.',
    category: 'AI',
    isNew: true,
    examples: [
      { name: 'prompt-input-demo' },
      { name: 'prompt-input-streaming', title: 'Streaming', description: 'While status is "streaming", the send button becomes a stop button and submitting is blocked.' },
    ],
    usage: {
      import: `import {
  PromptInput,
  PromptInputCounter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from '@kerdosui/react'`,
      code: `<PromptInput onSubmit={(text) => send(text)} status={status} onStop={stop} maxTokens={4000}>
  <PromptInputTextarea placeholder="Ask anything" />
  <PromptInputToolbar>
    <PromptInputCounter />
    <PromptInputSubmit />
  </PromptInputToolbar>
</PromptInput>`,
    },
    api: [
      { name: 'PromptInput', props: [
        { name: 'onSubmit', type: '(value: string) => void', description: 'Called with the trimmed text. Never called for empty input.' },
        { name: 'onStop', type: '() => void', description: 'Called when the stop button is pressed.' },
        { name: 'status', type: '"ready" | "submitted" | "streaming" | "error"', default: '"ready"', description: 'Generation state. Submitting is blocked while submitted or streaming.' },
        { name: 'submitOn', type: '"enter" | "mod-enter"', default: '"enter"', description: 'Which keys submit. With mod-enter, plain Enter adds a new line.' },
        { name: 'maxTokens', type: 'number', description: 'Blocks submit and turns the counter red when exceeded.' },
        { name: 'maxLength', type: 'number', description: 'Maximum characters, enforced by the textarea.' },
        { name: 'countTokens', type: '(text: string) => number', default: 'estimateTokens', description: 'Token counter. The default estimates one token per four characters.' },
        { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial text.' },
        { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the text changes.' },
        { name: 'clearOnSubmit', type: 'boolean', default: 'true', description: 'Clears the text after submitting.' },
        { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the whole input.' },
      ] },
      { name: 'PromptInputTextarea', props: [
        { name: 'minRows', type: 'number', default: '1', description: 'Smallest height in rows.' },
        { name: 'maxHeight', type: 'number', default: '200', description: 'Height in px at which it stops growing and scrolls.' },
      ] },
      { name: 'PromptInputCounter', props: [
        { name: 'unit', type: '"tokens" | "characters"', default: '"tokens"', description: 'What to count.' },
      ] },
    ],
    keyboard: [
      { keys: 'Enter', description: 'Submits (when submitOn is "enter").' },
      { keys: 'Shift+Enter', description: 'Adds a new line.' },
      { keys: 'Ctrl+Enter / Cmd+Enter', description: 'Submits (when submitOn is "mod-enter").' },
    ],
    accessibility: ['Enter does not submit while an IME composition is in progress.', 'The textarea takes its aria-label from the placeholder unless you set one.'],
  },
  {
    slug: 'typewriter-text',
    title: 'Typewriter Text',
    description: 'Types text out one character at a time with a blinking cursor. Keeps typing as streamed text grows.',
    category: 'AI',
    isNew: true,
    examples: [
      { name: 'typewriter-text-demo' },
      { name: 'typewriter-text-streaming', title: 'Streaming', description: 'When the text grows by appending, typing continues from where it was.' },
    ],
    usage: {
      import: `import { TypewriterText } from '@kerdosui/react'`,
      code: `<TypewriterText text="Kerdos UI ships the future." speed={30} />`,
    },
    api: [
      { name: 'TypewriterText', props: [
        { name: 'text', type: 'string', description: 'The text to reveal.' },
        { name: 'speed', type: 'number', default: '20', description: 'Milliseconds per character.' },
        { name: 'startDelay', type: 'number', default: '0', description: 'Milliseconds before typing starts.' },
        { name: 'cursor', type: 'boolean', default: 'true', description: 'Show the blinking cursor.' },
        { name: 'persistCursor', type: 'boolean', default: 'true', description: 'Keep the cursor after typing ends.' },
        { name: 'animate', type: 'boolean', default: 'true', description: 'Set to false to show everything at once.' },
        { name: 'onComplete', type: '() => void', description: 'Called when all the text is visible.' },
      ] },
    ],
    accessibility: [
      'Screen readers get the full text immediately; the animated copy is aria-hidden.',
      'Users with prefers-reduced-motion see the full text with no animation.',
      'Also available as the useTypewriter(text, options) hook.',
    ],
  },
  {
    slug: 'code-block',
    title: 'Code Block',
    description: 'A code viewer with a filename or language header, optional line numbers and a copy button.',
    category: 'AI',
    isNew: true,
    examples: [
      { name: 'code-block-demo' },
      { name: 'code-block-lines', title: 'Line numbers and highlights' },
    ],
    usage: {
      import: `import { CodeBlock } from '@kerdosui/react'`,
      code: `<CodeBlock language="tsx" filename="app.tsx" code={source} showLineNumbers />`,
    },
    api: [
      { name: 'CodeBlock', props: [
        { name: 'code', type: 'string', description: 'The source. The copy button copies exactly this.' },
        { name: 'language', type: 'string', description: 'Label shown in the header.' },
        { name: 'filename', type: 'string', description: 'Shown instead of the language.' },
        { name: 'showLineNumbers', type: 'boolean', default: 'false', description: 'Adds line numbers.' },
        { name: 'highlightLines', type: 'number[]', description: '1-based lines to emphasise.' },
        { name: 'html', type: 'string', description: 'Pre-highlighted HTML, for example from Shiki. Replaces the plain lines.' },
        { name: 'maxHeight', type: 'string', description: 'CSS max-height before the code scrolls.' },
      ] },
    ],
    accessibility: [
      'The library has no syntax highlighter dependency. To colour code, pass the output of Shiki\'s codeToHtml as html. Only pass HTML you generated yourself.',
      'Line numbers are aria-hidden and not selectable, so copying and screen readers get clean code.',
    ],
  },
  {
    slug: 'reasoning',
    title: 'Reasoning',
    description: 'A collapsible panel for a model\'s thinking. Opens while streaming, then reports how long it took.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'reasoning-demo' }],
    usage: {
      import: `import { Reasoning, ReasoningContent, ReasoningTrigger } from '@kerdosui/react'`,
      code: `<Reasoning isStreaming={isThinking}>
  <ReasoningTrigger />
  <ReasoningContent>{thoughts}</ReasoningContent>
</Reasoning>`,
    },
    api: [
      { name: 'Reasoning', props: [
        { name: 'isStreaming', type: 'boolean', default: 'false', description: 'True while thinking. Opens the panel and starts a timer.' },
        { name: 'duration', type: 'number', description: 'Seconds spent thinking. Measured from isStreaming when omitted.' },
        { name: 'autoClose', type: 'boolean', default: 'true', description: 'Closes shortly after streaming ends.' },
        { name: 'open / defaultOpen', type: 'boolean', description: 'Controlled or initial state.' },
        { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when toggled.' },
      ] },
      { name: 'ReasoningTrigger', props: [
        { name: 'getLabel', type: '({ isStreaming, duration }) => ReactNode', description: 'Customise the label text.' },
      ] },
    ],
    keyboard: [{ keys: 'Space / Enter', description: 'Toggles the panel.' }],
  },
  {
    slug: 'suggestion',
    title: 'Suggestion',
    description: 'Quick-reply chips shown with a prompt.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'suggestion-demo' }],
    usage: {
      import: `import { Suggestion, Suggestions } from '@kerdosui/react'`,
      code: `<Suggestions>
  <Suggestion suggestion="Explain theming" onSelect={(text) => setPrompt(text)} />
</Suggestions>`,
    },
    api: [
      { name: 'Suggestion', props: [
        { name: 'suggestion', type: 'string', description: 'The label, also passed to onSelect.' },
        { name: 'onSelect', type: '(suggestion: string) => void', description: 'Called with the text when clicked.' },
      ] },
      { name: 'Suggestions', props: [
        { name: 'scroll', type: 'boolean', default: 'false', description: 'Scroll horizontally instead of wrapping.' },
      ] },
    ],
  },
]
