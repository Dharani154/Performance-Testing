import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
  vus: 10,            // number of users
  duration: '20s',    // test duration
};

export default function () {
  let res = http.get('http://10.255.255.254');

  check(res, {
    "status is 200": (r) => r.status === 200,
  });

  sleep(1);
}
