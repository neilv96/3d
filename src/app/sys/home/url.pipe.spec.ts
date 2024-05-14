import { UrlPipe } from './url.pipe';

describe('UrlPipe', () => {
  it('create an instance', () => {
    // @ts-ignore
	  const pipe = new UrlPipe();
    expect(pipe).toBeTruthy();
  });
});
