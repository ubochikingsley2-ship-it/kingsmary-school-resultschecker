CREATE TABLE results (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_name TEXT NOT NULL,
    term TEXT NOT NULL,
    percentage TEXT,
    subjects JSONB NOT NULL,
    code TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    uploaded_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_results_code ON results(code);
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read by code" ON results FOR SELECT USING (true);
CREATE POLICY "Allow admin insert" ON results FOR INSERT WITH CHECK (true);