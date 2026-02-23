#!/usr/bin/env python3
import json
import os
import sys
import subprocess
import re
import urllib.request
import urllib.error

def get_star_count():
    # Try to get the token from git config
    token = None
    try:
        output = subprocess.check_output(
            ['git', 'config', '--get', 'remote.origin.url'],
            cwd=os.path.dirname(__file__) + '/..',
            stderr=subprocess.DEVNULL
        ).decode().strip()
        # Extract token from URL if present
        match = re.search(r'https://(.+?):(.+?)@', output)
        if match:
            token = match.group(2)
    except:
        pass
    
    # If token not found, try environment variable
    if not token:
        token = os.environ.get('GITHUB_TOKEN')
    
    # Determine repo owner and name from git remote
    repo_url = None
    try:
        repo_url = subprocess.check_output(
            ['git', 'config', '--get', 'remote.origin.url'],
            cwd=os.path.dirname(__file__) + '/..',
            stderr=subprocess.DEVNULL
        ).decode().strip()
    except:
        pass
    
    if not repo_url:
        print("Error: Could not determine repository URL")
        return None
    
    # Extract owner/repo
    # https://token@github.com/owner/repo.git
    match = re.search(r'github\.com[/:]([^/]+)/([^/.]+)', repo_url)
    if not match:
        print("Error: Could not parse owner/repo from URL")
        return None
    owner = match.group(1)
    repo = match.group(2).replace('.git', '')
    
    # Fetch star count using GitHub API
    url = f'https://api.github.com/repos/{owner}/{repo}'
    headers = {'User-Agent': 'DevFlow-CLI-Star-Tracker'}
    if token:
        headers['Authorization'] = f'token {token}'
    
    req = urllib.request.Request(url, headers=headers)
    try:
        response = urllib.request.urlopen(req)
        data = json.loads(response.read())
        stars = data.get('stargazers_count', 0)
        return stars
    except urllib.error.HTTPError as e:
        if e.code == 403:
            # Account suspended
            print(f"GitHub account suspended: {e.reason}")
        elif e.code == 404:
            # Repository not found
            print(f"Repository not found (404): {e.reason}")
        else:
            print(f"Error fetching star count: {e.code} {e.reason}")
        return None
    except Exception as e:
        print(f"Network error: {e}")
        return None

if __name__ == '__main__':
    stars = get_star_count()
    if stars is not None:
        print(f"Current stars: {stars}")
    else:
        # Fallback: read placeholder from index.html
        try:
            with open(os.path.join(os.path.dirname(__file__), '..', 'index.html'), 'r') as f:
                html = f.read()
                import re
                match = re.search(r'const starCount = (\d+);', html)
                if match:
                    stars = int(match.group(1))
                    print(f"Placeholder stars (from index.html): {stars}")
                else:
                    print("No star count found; assuming 0")
                    stars = 0
        except:
            stars = 0
            print("Error reading placeholder; assuming 0 stars")
    
    # Output as JSON for easy parsing
    result = {
        "stars": stars,
        "timestamp": subprocess.check_output(['date', '+%Y-%m-%d %H:%M:%S']).decode().strip(),
        "goal": 100,
        "progress_percent": min(100, (stars / 100) * 100)
    }
    print(json.dumps(result, indent=2))
    sys.exit(0)