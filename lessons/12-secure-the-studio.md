# 12: Secure the Studio
**Build:** A security checklist and private studio boundary. **Learn:** Authentication, HTTPS, least privilege.

Do not put a password or token in client-side JavaScript, a Git repository, or a URL. On a disposable local installation:

1. List which routes should be public (listener, schedule) and private (uploads, transmitter controls).
2. Confirm the private control service binds to loopback or a protected Unix socket.
3. Explain the difference between HTTPS encryption and account authentication.
4. Review Nginx access logs and check that failed sign-ins do not expose secrets.
5. For a public deployment, use a valid certificate and verify HTTPS before accepting credentials.

**Test:** A private route is inaccessible without authentication; a public listener page still loads. **Remix:** Draw a trust-boundary diagram from browser to Nginx to backend to transmitter.

**Safety:** Never test account security against a service you don't own or administer.
