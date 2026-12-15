import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

type Note = {
    id: number;
    title: string;
    body: string | null;
};

export default function NotesIndex({ notes }: { notes: Note[] }) {
    const [editing, setEditing] = useState<Note | null>(null);

    const form = useForm({ title: '', body: '' });

    function startEdit(note: Note) {
        setEditing(note);
        form.setData({ title: note.title, body: note.body ?? '' });
    }

    function cancelEdit() {
        setEditing(null);
        form.reset();
        form.clearErrors();
    }

    function submit(e: FormEvent) {
        e.preventDefault();

        if (editing) {
            form.put(`/notes/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
        } else {
            form.post('/notes', {
                preserveScroll: true,
                onSuccess: () => form.reset(),
            });
        }
    }

    function remove(note: Note) {
        if (confirm('Delete this note?')) {
            router.delete(`/notes/${note.id}`, { preserveScroll: true });
        }
    }

    return (
        <>
            <Head title="Notes" />
            <div className="mx-auto max-w-2xl p-6">
                <h1 className="mb-4 text-2xl font-semibold">Notes</h1>

                <form onSubmit={submit} className="mb-8 space-y-3 rounded border p-4">
                    <div>
                        <input
                            type="text"
                            placeholder="Title"
                            value={form.data.title}
                            onChange={(e) => form.setData('title', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                        />
                        {form.errors.title && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.title}</p>
                        )}
                    </div>
                    <div>
                        <textarea
                            placeholder="Body"
                            value={form.data.body}
                            onChange={(e) => form.setData('body', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                            rows={3}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
                        >
                            {editing ? 'Update note' : 'Add note'}
                        </button>
                        {editing && (
                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="rounded border px-4 py-2"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>

                {notes.length === 0 && <p className="text-gray-500">No notes yet.</p>}

                <ul className="space-y-3">
                    {notes.map((note) => (
                        <li key={note.id} className="rounded border p-4">
                            <h2 className="font-medium">{note.title}</h2>
                            {note.body && <p className="mt-1 text-gray-700">{note.body}</p>}
                            <div className="mt-3 flex gap-3 text-sm">
                                <button onClick={() => startEdit(note)} className="underline">
                                    Edit
                                </button>
                                <button
                                    onClick={() => remove(note)}
                                    className="text-red-600 underline"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}