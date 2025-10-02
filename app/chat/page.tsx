'use client'

import { useChat, experimental_useObject as useObject } from '@ai-sdk/react';
import { notificationSchema } from '../api/chat/schema';
import { useState } from 'react';
import DynamicForm from '@/components/dynamicForm';

const Page = () => {

    const [input, setInput] = useState('');
    const { messages, sendMessage, status } = useChat();
    return (
        <section className='grid w-full grid-cols-9 bg-red-500/20'>
            <div className='col-span-3 bg-green-500/10 border h-[40dvh]'>
            </div>
            <div className='col-span-4 bg-green-500/10 border h-[40dvh]'>
                <div className="flex flex-col w-full max-w-xl mx-auto stretch">
                    {messages.map(message => (
                        <div key={message.id} className="whitespace-pre-wrap">
                            {message.role === 'user' ? 'User: ' : 'AI: '}
                            {message.parts.map((part, i) => {
                                switch (part.type) {
                                    case 'text':
                                        let schema: any[] = [];
                                        try {
                                            schema = JSON.parse(part.text);
                                        } catch (e) {
                                            console.error("Invalid schema JSON in part.text:", e);
                                        }

                                        return (
                                            <div key={`${message.id}-${i}`}>
                                                {Array.isArray(schema) && schema.length > 0 ? (
                                                    <>
                                                    <DynamicForm schema={schema} />
                                                    <div>{part.text}</div>
                                                    </>
                                                ) : (
                                                    <div>{part.text}</div>
                                                )}
                                            </div>
                                        );
                                }
                            })}
                            {status}
                        </div>
                    ))}


                    <form
                        onSubmit={e => {
                            e.preventDefault();
                            sendMessage({ text: input });
                            setInput('');
                        }}
                    >
                        <input
                            className="fixed dark:bg-zinc-900 bottom-0 w-full max-w-md p-2 mb-8 border border-zinc-300 dark:border-zinc-800 rounded shadow-xl"
                            value={input}
                            placeholder="Say something..."
                            onChange={e => setInput(e.currentTarget.value)}
                        />
                    </form>
                </div>
            </div>
            <div className='col-span-2 bg-green-500/10 border h-[40dvh]'>

            </div>
        </section>
    )
}

export default Page