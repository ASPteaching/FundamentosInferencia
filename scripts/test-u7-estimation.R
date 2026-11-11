# Rscript --vanilla scripts/test-u7-estimation.R REPOSITORY SCRATCH_WORK
args<-commandArgs(trailingOnly=TRUE)
repo<-normalizePath(args[1],mustWork=TRUE)
setwd(normalizePath(args[2],mustWork=TRUE))
near<-function(a,b,tol=1e-8) stopifnot(max(abs(a-b))<tol)
env<-new.env(parent=globalenv())
png('u7-check-%02d.png',width=1400,height=1000)
for(file in c('07-estimacionPuntual.Rmd','exercises/05-Estimacion.Rmd')) {
  code<-tempfile(fileext='.R')
  knitr::purl(file.path(repo,file),output=code,quiet=TRUE)
  sys.source(code,envir=env)
}
dev.off()
# Uniform maximum: derive moments by numerical integration, then minimize risk.
n<-10;theta<-2
moment<-function(k) integrate(function(t) t^k*n*t^(n-1)/theta^n,0,theta)$value
near(moment(1),n*theta/(n+1));near(moment(2),n*theta^2/(n+2))
risk<-function(k) k^2*moment(2)-2*k*theta*moment(1)+theta^2
opt<-optimize(risk,c(.5,2))$minimum
near(opt,(n+2)/(n+1),tol=1e-5)
stopifnot(risk(opt)<risk((n+1)/n))
near(n/((n+1)^2*(n+2)),.006887052342,tol=1e-10)
near(1/(3*n),1/30)
# Gamma MOM inversion under the established scale/shape convention.
for(scale in c(.5,2)) for(shape in c(1.5,4)) {
  m1<-integrate(function(x) x*dgamma(x,shape=shape,scale=scale),0,Inf,rel.tol=1e-10)$value
  m2<-integrate(function(x) x^2*dgamma(x,shape=shape,scale=scale),0,Inf,rel.tol=1e-10)$value
  near((m2-m1^2)/m1,scale);near(m1^2/(m2-m1^2),shape)
}
# Bernoulli curvature from finite differences, including the boundary cases.
x<-c(0,1,0,1,1);ell<-function(p) sum(dbinom(x,1,p,log=TRUE))
h<-1e-4;p<-.6
near((ell(p+h)-2*ell(p)+ell(p-h))/h^2,-sum(x)/p^2-(length(x)-sum(x))/(1-p)^2,tol=1e-5)
stopifnot(prod(dbinom(rep(0,5),1,0))==1,prod(dbinom(rep(1,5),1,1))==1)
# Conditional Poisson probabilities: invariance to lambda and normalization.
tuples<-expand.grid(x1=0:4,x2=0:4,x3=0:4)
tuples<-tuples[rowSums(tuples)==4,]
cond<-function(lambda) apply(tuples,1,function(x) prod(dpois(x,lambda))/dpois(4,3*lambda))
near(sum(cond(.7)),1);near(cond(.7),cond(3))
# Fisher information for Poisson: score squared, not squared expectation.
lambda<-2.3;counts<-0:80
near(sum((counts/lambda-1)^2*dpois(counts,lambda)),1/lambda)
# Existing simulation outputs should agree with their analytical order, within Monte Carlo noise.
stopifnot(env$varianzas[1]<env$varianzas[2],abs(env$varianzas[2]-1/30)<.006)
cat('PASS: U7/exercise chunks, uniform risk, Gamma MOM, Bernoulli derivatives/boundaries, sufficiency and Fisher information.\n')
