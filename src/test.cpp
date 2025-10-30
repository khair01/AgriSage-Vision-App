// Bismillah 
#include<bits/stdc++.h>
#define ll long long
#define nl "\n"
#define vi vector<int>
#define vll vector<ll>
#define vvi vector<vector<int>>
#define vvl vector<vector<ll>>
#define pii pair<int,int>
#define pll pair<ll,ll>
#define pb push_back
#define mp make_pair
#define ff first
#define ss second
#define all(v) v.begin(), v.end()
#define rall(v) v.rbegin(), v.rend()
#define mod 1000000007
#define print(a) for(auto it: a) cout << it << " " << endl;
#define forn(a,n) for(int i = a ; i < n ; i++)
#define io ios_base::sync_with_stdio(0); cin.tie(0); cout.tie(0);

using namespace std;

void solve() {

    int n;
    cin >> n;
    vector<vector<int>> adj(n , vector<int>(n));
    for(int i = 0 ; i < n ; i ++){
        for(int j = 0 ; j < n ; j++){
            cin >> adj[i][j];
        }
    }
    vector<bool>vis(n , false);

    function < void(int) > f = [&](int node){
        if(vis[node])return;
        vis[node] = true;
        for(int i = 0 ; i < n ; i++){
            if(adj[node][i] == 1){
                f(i);
            }
        }
    };

    int cnt = 0;
    for(int i = 0 ; i < n ; i++){
        if(!vis[i]){
            cnt++;
            f(i);
        }
    }
    cout << cnt << endl;

}

signed main() {
    io;
    // freopen("input.txt", "r", stdin);
    // freopen("output.txt", "w", stdout);

    int t = 1;
    // cin >> t;
    // auto st = chrono::high_resolution_clock::now();
    forn(1, t + 1) {
        // cout << "debug";
        // cout << "Case #" << i << ": ";
        solve();
        nl;
    }
    // cerr << "Time: " << (ld)(chrono::duration_cast<chrono::milliseconds>(
    //     chrono::high_resolution_clock::now() - st).count()) / 1000.0 << "s";

    return 0;
}