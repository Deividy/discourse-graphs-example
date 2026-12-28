export function postedOn(job) {
    return job.published_on ?? job.created_at ?? null;
}
