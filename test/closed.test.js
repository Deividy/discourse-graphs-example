import assert from 'node:assert/strict';
import { test } from 'node:test';
import { saysClosed } from '../src/closed.js';

test('a page that opens can say the job is closed', () => {
    for (const said of [
        '<strong>Closed.</strong> No longer accepting applications.',
        'The job listing has expired.',
        'This position is no longer active'
    ]) {
        assert.ok(saysClosed(`<p>${said}</p><p>Build the API.</p>`), said);
    }
});

test('a page that only supposes it is not a closed job', () => {
    for (const said of [
        'If this job is no longer available, we will tell you.',
        'We keep your data until the position has been filled.',
        '<script>const text = "This job has expired";</script>'
    ]) {
        assert.ok(!saysClosed(`<p>${said}</p><p>Build the API.</p>`), said);
    }
});

test('an empty page filled in by a script says nothing', () => {
    const html = '<div id="root"></div><script src="app.js"></script>';
    assert.ok(!saysClosed(html));
});
