// Mock File System and Shell Logic
const INITIAL_FS = {
  '/': {
    type: 'dir',
    children: {
      'home': {
        type: 'dir',
        children: {
          'guest': {
            type: 'dir',
            children: {}
          }
        }
      },
      'bin': {
        type: 'dir',
        children: {
          'ls': { type: 'file', content: 'binary' },
          'cat': { type: 'file', content: 'binary' },
          'help': { type: 'file', content: 'binary' },
          'grep': { type: 'file', content: 'binary' },
          'curl': { type: 'file', content: 'binary' }
        }
      },
      'etc': {
        type: 'dir',
        children: {
          'passwd': { type: 'file', content: 'root:x:0:0:root:/root:/bin/bash\nguest:x:1000:1000:guest:/home/guest:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin' },
          'shadow': { type: 'file', content: 'root:$6$rounds=4096$salt$hash:19000:0:99999:7:::\nguest:$6$rounds=4096$salt$hash:19000:0:99999:7:::' },
          'version': { type: 'file', content: 'ShadowLabs OS v1.0.4-beta' },
          'motd': { type: 'file', content: 'AUTHORIZED ACCESS ONLY. All activities are monitored.' },
          'hostname': { type: 'file', content: 'shadow-labs-v1' }
        }
      },
      'var': {
        type: 'dir',
        children: {
          'log': {
            type: 'dir',
            children: {
              'auth.log': { type: 'file', content: 'Jan 28 20:00:01 shadowlabs sshd[123]: Accepted password for guest' }
            }
          },
          'www': {
            type: 'dir',
            children: {}
          }
        }
      },
      'tmp': {
        type: 'dir',
        children: {}
      }
    }
  }
};

class Shell {
  constructor(sharedFS = null) {
    this.fs = sharedFS || JSON.parse(JSON.stringify(INITIAL_FS));
    this.cwd = '/home/guest';
    this.history = [];
  }

  reset(newFS = null) {
    this.fs = newFS || JSON.parse(JSON.stringify(INITIAL_FS));
    this.cwd = '/home/guest';
  }

  setFile(path, content) {
    const absPath = path.startsWith('/') ? path : '/home/guest/' + path;
    const parts = absPath.split('/').filter(p => p);
    const fileName = parts.pop();
    
    let current = this.fs['/'];
    for (const part of parts) {
      if (!current.children[part]) {
        current.children[part] = { type: 'dir', children: {} };
      }
      current = current.children[part];
    }
    
    current.children[fileName] = { type: 'file', content: content };
  }

  getDir(path) {
    if (path === '/') return this.fs['/'];
    if (!path) return null;
    const parts = path.split('/').filter(p => p);
    let current = this.fs['/'];
    for (const part of parts) {
      if (current.children && current.children[part]) {
        current = current.children[part];
      } else {
        return null;
      }
    }
    return current;
  }

  getPromptPath() {
    if (this.cwd === '/home/guest') return '~';
    return this.cwd;
  }

  getAbsolutePath(path) {
    if (path === '~') return '/home/guest';
    if (path.startsWith('/')) return path;
    const current = this.cwd === '/' ? [] : this.cwd.split('/').filter(p => p);
    const parts = path.split('/').filter(p => p);
    
    for (const part of parts) {
      if (part === '..') {
        current.pop();
      } else if (part !== '.') {
        current.push(part);
      }
    }
    return '/' + (current.join('/') || '');
  }

  execute(commandLine) {
    const trimmed = commandLine.trim();
    if (trimmed) this.history.push(trimmed);
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
      case 'ls':
        return this.ls(args);
      case 'cd':
        return this.cd(args);
      case 'pwd':
        return this.cwd;
      case 'cat':
        return this.cat(args);
      case 'grep':
        return this.grep(args);
      case 'clear':
        return 'CLEAR_TERMINAL';
      case 'whoami':
        return 'guest';
      case 'hostname':
        return 'shadow-labs-v1';
      case 'uname':
        return 'Linux shadow-labs-v1 5.15.0-shadow #1 SMP PREEMPT x86_64 GNU/Linux';
      case 'history':
        return this.history.map((h, i) => `  ${i + 1}  ${h}`).join('\n');
      case 'curl':
        return this.curl(args);
      case 'help':
        return 'Available commands: ls, cd, pwd, cat, grep, curl, whoami, hostname, uname, history, clear, help, version';
      case 'version':
        return 'ShadowLabs OS v1.0.4-beta (kernel 5.15.0-shadow)';
      case '':
        return '';
      default:
        return `sh: command not found: ${cmd}`;
    }
  }

  ls(args) {
    const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
    const path = args.find(arg => !arg.startsWith('-')) || this.cwd;
    const absPath = this.getAbsolutePath(path);
    const dir = this.getDir(absPath);

    if (!dir || dir.type !== 'dir') {
      return `ls: cannot access '${path}': No such directory`;
    }

    let entries = Object.keys(dir.children || {});
    if (!showAll) {
      entries = entries.filter(name => !name.startsWith('.'));
    }

    return entries.map(name => {
      const item = dir.children[name];
      return item.type === 'dir' ? name + '/' : name;
    }).join('  ');
  }

  cd(args) {
    const path = args[0] || '~';
    const absPath = this.getAbsolutePath(path);
    const dir = this.getDir(absPath);

    if (!dir || dir.type !== 'dir') {
      return `cd: no such file or directory: ${path}`;
    }

    this.cwd = absPath === '/' ? '/' : absPath;
    return '';
  }

  cat(args) {
    if (args.length === 0) return 'usage: cat [file]';
    const path = args[0];
    const absPath = this.getAbsolutePath(path);
    const parts = absPath.split('/').filter(p => p);
    const fileName = parts.pop();
    const dirPath = '/' + parts.join('/');
    const dir = this.getDir(dirPath);

    if (dir && dir.children && dir.children[fileName]) {
      const file = dir.children[fileName];
      if (file.type === 'file') {
        if (absPath === '/etc/shadow') return 'cat: /etc/shadow: Permission denied';
        return file.content;
      } else {
        return `cat: ${path}: Is a directory`;
      }
    }
    return `cat: ${path}: No such file or directory`;
  }

  grep(args) {
    if (args.length < 2) return 'usage: grep [pattern] [file]';
    const pattern = args[0];
    const path = args[1];
    const content = this.cat([path]);
    
    if (content.startsWith('cat:') || content.startsWith('usage:')) {
      return content.replace('cat:', 'grep:');
    }

    const lines = content.split('\n');
    const matches = lines.filter(line => line.toLowerCase().includes(pattern.toLowerCase()));
    return matches.join('\n');
  }

  curl(args) {
    if (args.length === 0) return 'usage: curl [url]';
    const argStr = args.join(' ');
    
    // Apex Systems (Room 10) Logic
    if (argStr.includes('api.apex-corp.internal')) {
      const headerIndex = args.indexOf('-H');
      const headerContent = headerIndex !== -1 ? args[headerIndex + 1] : '';
      
      if (argStr.includes('/v1/auth')) {
        if (headerContent.includes('X-API-KEY: KEY_APX_2026_DEV')) {
          return 'HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "status": "success",\n  "token": "apex_jwt_ae88b12.c9912.88f1",\n  "expires": "1h",\n  "note": "Use this token as Bearer in Authorization header or session_token cookie"\n}';
        }
        return 'HTTP/1.1 403 Forbidden\nContent-Type: application/json\n\n{"error": "Missing or invalid X-API-KEY header"}';
      }
      
      if (argStr.includes('/v1/status')) {
        return 'HTTP/1.1 200 OK\n\n{"system": "online", "version": "v2.4-stable", "environment": "production"}';
      }

      return 'HTTP/1.1 404 Not Found\n\n{"error": "Endpoint not found"}';
    }

    if (argStr.includes('bank-portal.local') || argStr.includes('10.0.0.5')) {
      if (args.includes('-I') || args.includes('--head')) {
        localStorage.setItem('shadow_hints_unlocked', 'true');
        return 'HTTP/1.1 200 OK\nDate: Wed, 28 Jan 2026 12:00:00 GMT\nServer: Apache/2.4.41 (Ubuntu)\nX-Powered-By: PHP/7.4.3\nX-Developer-Mode: Enabled\nSet-Cookie: dev_hint=check_local_storage; Path=/;\nContent-Type: text/html; charset=UTF-8';
      }
      return '<html><head><title>National Cyber Bank</title></head><body><h1>Welcome to National Cyber Bank</h1><p>Our online portal is currently undergoing scheduled maintenance. Please check back later.</p><!-- TODO: Remove development session in production --></body></html>';
    }
    return `curl: (7) Failed to connect to ${url} port 80: Connection refused`;
  }
}

export const shell = new Shell();
export default Shell;
