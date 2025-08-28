-- Insert a default admin user (replace with your email)
-- You'll need to sign up with this email first
INSERT INTO public.admin_users (id, email)
SELECT id, email 
FROM auth.users 
WHERE email = 'admin@thegreatpreslav.com'
ON CONFLICT (id) DO NOTHING;
