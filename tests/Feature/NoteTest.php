<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

test('a user can create a note', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('notes.store'), ['title' => 'First note', 'body' => 'Hello'])
        ->assertRedirect(route('notes.index'));

    expect($user->notes()->where('title', 'First note')->exists())->toBeTrue();
});

test('a user can update their note', function () {
    $user = User::factory()->create();
    $note = $user->notes()->create(['title' => 'Old', 'body' => 'x']);

    $this->actingAs($user)
        ->put(route('notes.update', $note), ['title' => 'New', 'body' => 'y'])
        ->assertRedirect(route('notes.index'));

    expect($note->refresh()->title)->toBe('New');
});

test('a user can delete their note', function () {
    $user = User::factory()->create();
    $note = $user->notes()->create(['title' => 'Bye', 'body' => 'x']);

    $this->actingAs($user)
        ->delete(route('notes.destroy', $note))
        ->assertRedirect(route('notes.index'));

    expect(Note::find($note->id))->toBeNull();
});
