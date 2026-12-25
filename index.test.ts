import { promiseAllLimited, promiseAllSettledLimited } from './index';

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

describe('promiseAllParallel', () => {
  it('keeps order', async () => {
    expect(
      await promiseAllLimited(10,
        
        new Array(100).fill(0).map((_, i) => i).map(i => () => Promise.resolve(i)),
      )
    ).toEqual(new Array(100).fill(0).map((_, i) => i))
  })

  it('runs at most `limit` jobs at the same time', async () => {
    let running = 0;
    let maxRunning = 0;
    const jobs = new Array(10).fill(0).map(() => async () => {
      running++;
      maxRunning = Math.max(maxRunning, running);
      await wait(5);
      running--;
    });

    await promiseAllLimited(3, jobs);

    expect(maxRunning).toBe(3);
  })

  describe('when a job fails', () => {
    // Starts 8 jobs. The job with the index `failingIndex` fails.
    const runWithFailingJob = async (limit: number, failingIndex: number, fail: () => Promise<void>) => {
      const started: number[] = [];
      const finished: number[] = [];
      const jobs = new Array(8).fill(0).map((_, i) => () => {
        started.push(i);
        if (i === failingIndex) {
          return fail();
        }
        return wait(20).then(() => { finished.push(i); });
      });

      const error = await promiseAllLimited(limit, jobs).then(() => undefined, e => e);
      // Longer than all 8 jobs need, so a job that starts too late is found.
      await wait(200);

      return { error, started, finished };
    };

    const rejectLater = () => wait(5).then(() => { throw new Error('job failed'); });
    const throwNow = () => { throw new Error('job failed'); };

    it.each([1, 2, 3])('rejects with the error and starts no more jobs (limit %i)', async (limit) => {
      const { error, started } = await runWithFailingJob(limit, 0, rejectLater);

      expect(error).toEqual(new Error('job failed'));
      expect(started).toEqual(new Array(limit).fill(0).map((_, i) => i));
    })

    it('starts no more jobs when a job throws before it returns a promise', async () => {
      const { error, started } = await runWithFailingJob(3, 1, throwNow);

      expect(error).toEqual(new Error('job failed'));
      expect(started).toEqual([0, 1]);
    })

    it('lets the jobs that already run finish', async () => {
      const { finished } = await runWithFailingJob(3, 0, rejectLater);

      expect(finished).toEqual([1, 2]);
    })
  })
})

describe('promiseAllSettledLimited', () => {
  it('runs all jobs after a job fails and keeps the order of the results', async () => {
    const error = new Error('job failed');
    const jobs = [30, 5, 20, 10].map((ms, i) => async () => {
      await wait(ms);
      if (i === 1) {
        throw error;
      }
      return i;
    });

    expect(await promiseAllSettledLimited(2, jobs)).toEqual([
      { status: 'fulfilled', value: 0 },
      { status: 'rejected', reason: error },
      { status: 'fulfilled', value: 2 },
      { status: 'fulfilled', value: 3 },
    ]);
  })

  it('runs all jobs with the limit 1 when each job fails', async () => {
    const started: number[] = [];
    const jobs = [0, 1, 2].map(i => async () => {
      started.push(i);
      throw i;
    });

    const results = await promiseAllSettledLimited(1, jobs);

    expect(started).toEqual([0, 1, 2]);
    expect(results).toEqual([0, 1, 2].map(reason => ({ status: 'rejected', reason })));
  })

  it('returns a rejected result when a job throws before it returns a promise', async () => {
    const error = new Error('job failed');

    const results = await promiseAllSettledLimited(2, [
      () => { throw error; },
      () => Promise.resolve('ok'),
    ]);

    expect(results).toEqual([
      { status: 'rejected', reason: error },
      { status: 'fulfilled', value: 'ok' },
    ]);
  })

  it('runs at most `limit` jobs at the same time', async () => {
    let running = 0;
    let maxRunning = 0;
    const jobs = new Array(10).fill(0).map((_, i) => async () => {
      running++;
      maxRunning = Math.max(maxRunning, running);
      await wait(5);
      running--;
      if (i % 2 === 0) {
        throw new Error('job failed');
      }
    });

    await promiseAllSettledLimited(3, jobs);

    expect(maxRunning).toBe(3);
  })

  it('returns an empty array for no jobs', async () => {
    expect(await promiseAllSettledLimited(3, [])).toEqual([]);
  })
})
