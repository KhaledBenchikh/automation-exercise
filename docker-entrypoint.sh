#!/bin/sh

set +e
"$@"
test_status=$?

npm run test:report
report_status=$?

if [ "$test_status" -ne 0 ]; then
  exit "$test_status"
fi

exit "$report_status"
