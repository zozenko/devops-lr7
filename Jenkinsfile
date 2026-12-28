pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    triggers {
        pollSCM('* * * * *')
    }

    stages {
        stage('Build') {
            steps {
                sh '''
                    rm -rf dist
                    cp -r site dist
                    COMMIT=$(git rev-parse --short HEAD)
                    sed -i "s/__BUILD__/$BUILD_NUMBER/; s/__COMMIT__/$COMMIT/" dist/index.html
                '''
            }
        }
        stage('Test') {
            steps {
                sh 'node --test tests/*.test.js'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    cd /srv/site
                    mkdir "releases/$BUILD_NUMBER"
                    cp -r "$WORKSPACE/dist/." "releases/$BUILD_NUMBER/"
                    ln -sfn "releases/$BUILD_NUMBER" current.tmp
                    mv -Tf current.tmp current
                    curl -fsS http://web/ | grep "Збірка $BUILD_NUMBER,"
                    ls -1 releases | sort -n | head -n -5 | xargs -r -I{} rm -rf "releases/{}"
                '''
            }
        }
    }
}